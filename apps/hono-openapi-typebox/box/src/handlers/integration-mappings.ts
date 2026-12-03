import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  FolderReferenceSchema,
  IntegrationMappingSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingsSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingsTeamsSchema,
  IntegrationMappingTeamsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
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

export const integrationMappingsHandler = new Hono()
  .get(
    '/integration_mappings/slack',
    describeRoute({
      operationId: 'get_integration_mappings_slack',
      summary: 'List Slack integration mappings',
      description:
        "Lists [Slack integration mappings](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack) in a users' enterprise.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.",
      responses: {
        '200': {
          description: 'Returns a collection of integration mappings.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMappingsSchema)) },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the\nrequest due to an apparent client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          marker: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partner_item_type: Type.Optional(Type.Literal('channel')),
          partner_item_id: Type.Optional(Type.String()),
          box_item_id: Type.Optional(Type.String()),
          box_item_type: Type.Optional(Type.Literal('folder')),
          is_manually_created: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/slack',
    describeRoute({
      operationId: 'post_integration_mappings_slack',
      summary: 'Create Slack integration mapping',
      description:
        'Creates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack)\nby mapping a Slack channel to a Box item.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      responses: {
        '201': {
          description: 'Returns the created integration mapping.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMappingSchema)) },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options`\nwas supplied or the Box folder cannot be\nmapped to this `partner_item_id`.\nError codes:\n* `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\ndoesn't have co-owner collaboration or is\nnot an owner of the `box_item_id`,\n* `CHANNEL_ALREADY_MAPPED` - channel is already\n  mapped to another `box_item_id`,\n* `CHANNEL_NOT_FOUND` - channel was not found,\n* `CHANNEL_NOT_SUITABLE_FOR_CFS` - connect channel, not\nsuitable for Box as Content layer for Slack,\n* `BOX_ENTERPRISE_MISMATCH` - Box folder must be\nowned by the enterprise, which is configured\nto use Box as Content layer for Slack,\n* `CFS_DISABLED` - Box as Content layer\nfor Slack must be enabled for a provided\nSlack workspace or organization\n* `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must\nbe internally owned to the admin's enterprise,\n* `JWT_APP_NOT_AUTHORIZED` - JWT authorization error.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator('json', toStandardSchemaV1(IntegrationMappingSlackCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/slack/:integration_mapping_id',
    describeRoute({
      operationId: 'put_integration_mappings_slack_id',
      summary: 'Update Slack integration mapping',
      description:
        'Updates a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\nSupports updating the Box folder ID and options.\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      responses: {
        '200': {
          description: 'Returns the updated integration mapping object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IntegrationMappingSchema)) },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options` was\nsupplied or the Box folder cannot be mapped to this `partner_item`.\nError codes:\n* `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\n  doesn't have co-owner collaboration or is\n  not an owner of the `box_item_id`,\n* `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must be\n  internally owned to the admin's enterprise,\n* `JWT_APP_NOT_AUTHORIZED` - JWT authorization error.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns `not_found` if integration mapping object was not found.',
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
      tags: ['Integration mappings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ integration_mapping_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          box_item: Type.Optional(IntegrationMappingBoxItemSlackSchema),
          options: Type.Optional(IntegrationMappingSlackOptionsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/slack/:integration_mapping_id',
    describeRoute({
      operationId: 'delete_integration_mappings_slack_id',
      summary: 'Delete Slack integration mapping',
      description:
        'Deletes a [Slack integration mapping](https://support.box.com/hc/en-us/articles/4415585987859-Box-as-the-Content-Layer-for-Slack).\n\n\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      responses: {
        '204': { description: 'Empty body in response.' },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ integration_mapping_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integration_mappings/teams',
    describeRoute({
      operationId: 'get_integration_mappings_teams',
      summary: 'List Teams integration mappings',
      description:
        "Lists [Teams integration mappings](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams) in a users' enterprise.\nYou need Admin or Co-Admin role to\nuse this endpoint.",
      responses: {
        '200': {
          description: 'Returns a collection of integration mappings.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationMappingsTeamsSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the\nrequest due to an apparent client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          partner_item_type: Type.Optional(
            Type.Union([Type.Literal('channel'), Type.Literal('team')]),
          ),
          partner_item_id: Type.Optional(Type.String()),
          box_item_id: Type.Optional(Type.String()),
          box_item_type: Type.Optional(Type.Literal('folder')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/teams',
    describeRoute({
      operationId: 'post_integration_mappings_teams',
      summary: 'Create Teams integration mapping',
      description:
        'Creates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams)\nby mapping a Teams channel to a Box item.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      responses: {
        '201': {
          description: 'Returns the created integration mapping.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationMappingTeamsSchema)),
            },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options`\nwas supplied or the Box folder cannot be\nmapped to this `partner_item_id`.\nError codes:\n  * `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\n  doesn't have co-owner collaboration or is\n  not an owner of the `box_item_id`,\n  * `CHANNEL_ALREADY_MAPPED` - channel is already\n    mapped to another `box_item_id`,\n  * `TEAM_ALREADY_MAPPED` - team is already\n    mapped to another `box_item_id`,\n  * `BOX_ENTERPRISE_MISMATCH` - Box folder must be\n  owned by the enterprise, which is configured\n  to use Box as Content layer for Teams,\n  * `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must\n  be internally owned to the admin's enterprise\n  * `FOLDER_ALREADY_MAPPED` - Box folder must not be mapped to another integration mapping.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the integration mapping, record or folder could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator('json', toStandardSchemaV1(IntegrationMappingTeamsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/teams/:integration_mapping_id',
    describeRoute({
      operationId: 'put_integration_mappings_teams_id',
      summary: 'Update Teams integration mapping',
      description:
        'Updates a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nSupports updating the Box folder ID and options.\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      responses: {
        '200': {
          description: 'Returns the updated integration mapping object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(IntegrationMappingTeamsSchema)),
            },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options` was\nsupplied or the Box folder cannot be mapped to this `partner_item`.\nError codes:\n* `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\n  doesn't have co-owner collaboration or is\n  not an owner of the `box_item_id`,\n* `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must be\n  internally owned to the admin's enterprise,\n* `FOLDER_ALREADY_MAPPED` - Box folder must not be mapped to another integration mapping.",
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns `not_found` if integration mapping object was not found.',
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
      tags: ['Integration mappings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ integration_mapping_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          box_item: Type.Optional(
            Type.Intersect([
              FolderReferenceSchema,
              Type.Any({
                description:
                  'The Box folder, to which the object from the partner app domain is mapped.',
              }),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/teams/:integration_mapping_id',
    describeRoute({
      operationId: 'delete_integration_mappings_teams_id',
      summary: 'Delete Teams integration mapping',
      description:
        'Deletes a [Teams integration mapping](https://support.box.com/hc/en-us/articles/360044681474-Using-Box-for-Teams).\nYou need Admin or Co-Admin role to\nuse this endpoint.',
      responses: {
        '204': { description: 'Empty body in response.' },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ integration_mapping_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
