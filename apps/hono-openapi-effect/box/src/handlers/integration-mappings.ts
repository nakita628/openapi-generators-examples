import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrationMappingsSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the\nrequest due to an apparent client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          partner_item_type: Schema.optionalKey(Schema.Literal('channel')),
          partner_item_id: Schema.optionalKey(Schema.String),
          box_item_id: Schema.optionalKey(Schema.String),
          box_item_type: Schema.optionalKey(Schema.Literal('folder')),
          is_manually_created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrationMappingSchema)),
            },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options`\nwas supplied or the Box folder cannot be\nmapped to this `partner_item_id`.\nError codes:\n* `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\ndoesn't have co-owner collaboration or is\nnot an owner of the `box_item_id`,\n* `CHANNEL_ALREADY_MAPPED` - channel is already\n  mapped to another `box_item_id`,\n* `CHANNEL_NOT_FOUND` - channel was not found,\n* `CHANNEL_NOT_SUITABLE_FOR_CFS` - connect channel, not\nsuitable for Box as Content layer for Slack,\n* `BOX_ENTERPRISE_MISMATCH` - Box folder must be\nowned by the enterprise, which is configured\nto use Box as Content layer for Slack,\n* `CFS_DISABLED` - Box as Content layer\nfor Slack must be enabled for a provided\nSlack workspace or organization\n* `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must\nbe internally owned to the admin's enterprise,\n* `JWT_APP_NOT_AUTHORIZED` - JWT authorization error.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator('json', Schema.toStandardSchemaV1(IntegrationMappingSlackCreateRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntegrationMappingSchema)),
            },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options` was\nsupplied or the Box folder cannot be mapped to this `partner_item`.\nError codes:\n* `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\n  doesn't have co-owner collaboration or is\n  not an owner of the `box_item_id`,\n* `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must be\n  internally owned to the admin's enterprise,\n* `JWT_APP_NOT_AUTHORIZED` - JWT authorization error.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns `not_found` if integration mapping object was not found.',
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
      tags: ['Integration mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          box_item: Schema.optionalKey(IntegrationMappingBoxItemSlackSchema),
          options: Schema.optionalKey(IntegrationMappingSlackOptionsSchema),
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
      tags: ['Integration mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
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
              schema: resolver(Schema.toStandardSchemaV1(IntegrationMappingsTeamsSchema)),
            },
          },
        },
        '400': {
          description:
            'The server cannot or will not process the\nrequest due to an apparent client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns a `not_found` error if the integration mapping could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partner_item_type: Schema.optionalKey(Schema.Literals(['channel', 'team'])),
          partner_item_id: Schema.optionalKey(Schema.String),
          box_item_id: Schema.optionalKey(Schema.String),
          box_item_type: Schema.optionalKey(Schema.Literal('folder')),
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
              schema: resolver(Schema.toStandardSchemaV1(IntegrationMappingTeamsSchema)),
            },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options`\nwas supplied or the Box folder cannot be\nmapped to this `partner_item_id`.\nError codes:\n  * `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\n  doesn't have co-owner collaboration or is\n  not an owner of the `box_item_id`,\n  * `CHANNEL_ALREADY_MAPPED` - channel is already\n    mapped to another `box_item_id`,\n  * `TEAM_ALREADY_MAPPED` - team is already\n    mapped to another `box_item_id`,\n  * `BOX_ENTERPRISE_MISMATCH` - Box folder must be\n  owned by the enterprise, which is configured\n  to use Box as Content layer for Teams,\n  * `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must\n  be internally owned to the admin's enterprise\n  * `FOLDER_ALREADY_MAPPED` - Box folder must not be mapped to another integration mapping.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description:
            'Returns a `not_found` error if the integration mapping, record or folder could not be found.',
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
      tags: ['Integration mappings'],
    }),
    validator('json', Schema.toStandardSchemaV1(IntegrationMappingTeamsCreateRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(IntegrationMappingTeamsSchema)),
            },
          },
        },
        '400': {
          description:
            "Returns a `bad_request` if an incorrect `options` was\nsupplied or the Box folder cannot be mapped to this `partner_item`.\nError codes:\n* `SERVICE_ACCOUNT_IS_NOT_A_COOWNER_OR_OWNER` - service account\n  doesn't have co-owner collaboration or is\n  not an owner of the `box_item_id`,\n* `BOX_FOLDER_EXTERNALLY_OWNED` - Box folder must be\n  internally owned to the admin's enterprise,\n* `FOLDER_ALREADY_MAPPED` - Box folder must not be mapped to another integration mapping.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'Returns `not_found` if integration mapping object was not found.',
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
      tags: ['Integration mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          box_item: Schema.optionalKey(
            (() => {
              const M0 = FolderReferenceSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The Box folder, to which the object from the partner app domain is mapped.',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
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
      tags: ['Integration mappings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
