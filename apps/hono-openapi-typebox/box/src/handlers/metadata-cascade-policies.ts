import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ConflictErrorSchema,
  MetadataCascadePoliciesSchema,
  MetadataCascadePolicySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const metadataCascadePoliciesHandler = new Hono()
  .get(
    '/metadata_cascade_policies',
    describeRoute({
      operationId: 'get_metadata_cascade_policies',
      summary: 'List metadata cascade policies',
      description:
        'Retrieves a list of all the metadata cascade policies\nthat are applied to a given folder. This can not be used on the root\nfolder with ID `0`.',
      responses: {
        '200': {
          description: 'Returns a list of metadata cascade policies.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetadataCascadePoliciesSchema)),
            },
          },
        },
        '400': {
          description: 'Returns an error when any of the parameters are not in a valid format.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when the folder can not be accessed. This error often\nhappens when accessing the root folder with ID `0`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the folder can not be found or the user does not\nhave access to the folder.\n\n* `not_found` - The folder could not be found or the user does not have\n  access to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder_id: Type.String(),
          owner_enterprise_id: Type.Optional(Type.String()),
          marker: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_cascade_policies',
    describeRoute({
      operationId: 'post_metadata_cascade_policies',
      summary: 'Create metadata cascade policy',
      description:
        'Creates a new metadata cascade policy that applies a given\nmetadata template to a given folder and automatically\ncascades it down to any files within that folder.\n\nIn order for the policy to be applied a metadata instance must first\nbe applied to the folder the policy is to be applied to.',
      responses: {
        '201': {
          description: 'Returns a new of metadata cascade policy.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetadataCascadePolicySchema)),
            },
          },
        },
        '400': {
          description:
            'Returns an error when any of the parameters are not in a valid format.\n\n* `bad_request` - Either the `scope`, `templateKey`, or `folder_id` are\nnot in a valid format.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when trying to apply a policy to a restricted folder, for\nexample the root folder with ID `0`.\n\n* `forbidden` - Although the folder ID was valid and the user has access\nto the folder, the policy could not be applied to this folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the template or folder can not be found, or when the\nuser does not have access to the folder or template.\n\n* `instance_tuple_not_found` - The template could not be found or the user\ndoes not have access to the template.\n* `not_found` - The folder could not be found or the user\ndoes not have access to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error when a policy for this folder and template is already in\nplace.\n\n* `tuple_already_exists` - A cascade policy for this combination of\n`folder_id`, `scope` and `templateKey` already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder_id: Type.String({
            description:
              'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
            examples: ['1234567'],
          }),
          scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')], {
            description:
              'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
            examples: ['enterprise'],
          }),
          templateKey: Type.String({
            description:
              "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
            examples: ['productInfo'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    describeRoute({
      operationId: 'get_metadata_cascade_policies_id',
      summary: 'Get metadata cascade policy',
      description: 'Retrieve a specific metadata cascade policy assigned to a folder.',
      responses: {
        '200': {
          description: 'Returns a metadata cascade policy.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MetadataCascadePolicySchema)),
            },
          },
        },
        '404': {
          description:
            'Returns an error when the policy can not be found or the user does not\nhave access to the folder.\n\n* `instance_not_found` - The policy could not be found\n* `not_found` - The folder could not be found or the user does not have\n  access to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ metadata_cascade_policy_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metadata_cascade_policies/:metadata_cascade_policy_id',
    describeRoute({
      operationId: 'delete_metadata_cascade_policies_id',
      summary: 'Remove metadata cascade policy',
      description: 'Deletes a metadata cascade policy.',
      responses: {
        '204': {
          description: 'Returns an empty response when the policy\nis successfully deleted.',
        },
        '404': {
          description:
            'Returns an error when the policy can not be found or the user does not\nhave access to the folder.\n\n* `instance_not_found` - The policy could not be found\n* `not_found` - The folder could not be found or the user does not have\n  access to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ metadata_cascade_policy_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metadata_cascade_policies/:metadata_cascade_policy_id/apply',
    describeRoute({
      operationId: 'post_metadata_cascade_policies_id_apply',
      summary: 'Force-apply metadata cascade policy to folder',
      description:
        'Force the metadata on a folder with a metadata cascade policy to be applied to\nall of its children. This can be used after creating a new cascade policy to\nenforce the metadata to be cascaded down to all existing files within that\nfolder.',
      responses: {
        '202': {
          description:
            'Returns an empty response when the API call was successful. The metadata\ncascade operation will be performed asynchronously.\n\nThe API call will return directly, before the cascade operation\nis complete. There is currently no API to check for the status of this\noperation.',
        },
        '404': {
          description:
            'Returns an error when the policy can not be found or the user does not\nhave access to the folder.\n\n* `instance_not_found` - The policy could not be found\n* `not_found` - The folder could not be found or the user does not have\n  access to the folder.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ metadata_cascade_policy_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          conflict_resolution: Type.Union([Type.Literal('none'), Type.Literal('overwrite')], {
            description:
              'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
            examples: ['none'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
