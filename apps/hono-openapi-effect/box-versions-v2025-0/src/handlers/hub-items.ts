import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, HubItemsSchema } from '../components'

export const hubItemsHandler = new Hono().get(
  '/hub_items',
  describeRoute({
    operationId: 'get_hub_items_v2025.0',
    summary: 'Get Box Hub items',
    description: 'Retrieves all items associated with a Box Hub.',
    responses: {
      '200': {
        description: 'Retrieves the items associated with the specified Box Hub.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(HubItemsSchema)) },
        },
      },
      '401': {
        description:
          'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned if the Box Hub is not found, or the user does not\nhave access to the Box Hub.',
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
    tags: ['Box Hub Items'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hub_id: Schema.String,
        parent_id: Schema.optionalKey(Schema.String),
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
