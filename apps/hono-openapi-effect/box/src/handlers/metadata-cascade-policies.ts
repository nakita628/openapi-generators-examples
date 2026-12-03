import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ClientErrorSchema,
  ConflictErrorSchema,
  MetadataCascadePoliciesSchema,
  MetadataCascadePolicySchema,
} from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(MetadataCascadePoliciesSchema)),
            },
          },
        },
        '400': {
          description: 'Returns an error when any of the parameters are not in a valid format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when the folder can not be accessed. This error often\nhappens when accessing the root folder with ID `0`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the folder can not be found or the user does not\nhave access to the folder.\n\n* `not_found` - The folder could not be found or the user does not have\n  access to the folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String,
          owner_enterprise_id: Schema.optionalKey(Schema.String),
          marker: Schema.optionalKey(Schema.String),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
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
              schema: resolver(Schema.toStandardSchemaV1(MetadataCascadePolicySchema)),
            },
          },
        },
        '400': {
          description:
            'Returns an error when any of the parameters are not in a valid format.\n\n* `bad_request` - Either the `scope`, `templateKey`, or `folder_id` are\nnot in a valid format.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '403': {
          description:
            'Returns an error when trying to apply a policy to a restricted folder, for\nexample the root folder with ID `0`.\n\n* `forbidden` - Although the folder ID was valid and the user has access\nto the folder, the policy could not be applied to this folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns an error when the template or folder can not be found, or when the\nuser does not have access to the folder or template.\n\n* `instance_tuple_not_found` - The template could not be found or the user\ndoes not have access to the template.\n* `not_found` - The folder could not be found or the user\ndoes not have access to the folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description:
            'Returns an error when a policy for this folder and template is already in\nplace.\n\n* `tuple_already_exists` - A cascade policy for this combination of\n`folder_id`, `scope` and `templateKey` already exists.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConflictErrorSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description:
              'The ID of the folder to apply the policy to. This folder will\nneed to already have an instance of the targeted metadata\ntemplate applied to it.',
            jsonSchemaExamples: ['1234567'],
          }),
          scope: Schema.Literals(['global', 'enterprise']).annotate({
            description:
              'The scope of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.',
            jsonSchemaExamples: ['enterprise'],
          }),
          templateKey: Schema.String.annotate({
            description:
              "The key of the targeted metadata template. This template will\nneed to already have an instance applied to the targeted folder.\n\nIn many cases the template key is automatically derived\nof its display name, for example `Contract Template` would\nbecome `contractTemplate`. In some cases the creator of the\ntemplate will have provided its own template key.\n\nPlease [list the templates for an enterprise][list], or\nget all instances on a [file][file] or [folder][folder]\nto inspect a template's key.\n\n[list]: https://developer.box.com/reference/get-metadata-templates-enterprise\n[file]: https://developer.box.com/reference/get-files-id-metadata\n[folder]: https://developer.box.com/reference/get-folders-id-metadata",
            jsonSchemaExamples: ['productInfo'],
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
              schema: resolver(Schema.toStandardSchemaV1(MetadataCascadePolicySchema)),
            },
          },
        },
        '404': {
          description:
            'Returns an error when the policy can not be found or the user does not\nhave access to the folder.\n\n* `instance_not_found` - The policy could not be found\n* `not_found` - The folder could not be found or the user does not have\n  access to the folder.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ metadata_cascade_policy_id: Schema.String })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ metadata_cascade_policy_id: Schema.String })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Metadata cascade policies'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ metadata_cascade_policy_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conflict_resolution: Schema.Literals(['none', 'overwrite']).annotate({
            description:
              'Describes the desired behavior when dealing with the conflict\nwhere a metadata template already has an instance applied\nto a child.\n\n* `none` will preserve the existing value on the file\n* `overwrite` will force-apply the templates values over\n  any existing values.',
            jsonSchemaExamples: ['none'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
