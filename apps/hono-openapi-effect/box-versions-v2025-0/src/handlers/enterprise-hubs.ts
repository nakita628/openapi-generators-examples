import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ClientErrorSchema, HubsSchema } from '../components'

export const enterpriseHubsHandler = new Hono().get(
  '/enterprise_hubs',
  describeRoute({
    operationId: 'get_enterprise_hubs_v2025.0',
    summary: 'List all Box Hubs for requesting enterprise',
    description:
      'Retrieves all Box Hubs for a given enterprise.\n\nAdmins or Hub Co-admins of an enterprise\nwith GCM scope can make this call.',
    responses: {
      '200': {
        description: 'Returns all Box Hubs for the given user or enterprise.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HubsSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Box Hubs'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('relevance'))),
        direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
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
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2025.0') })),
  ),
  (c) => { throw new Error('Not implemented') },
)
