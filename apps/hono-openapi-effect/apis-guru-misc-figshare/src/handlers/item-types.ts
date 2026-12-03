import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorMessageSchema, ItemTypeSchema } from '../components'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  describeRoute({
    description:
      'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
    operationId: 'item_types_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ItemTypeSchema))),
          },
        },
        description: 'OK. An array of item types',
      },
      '400': { description: 'Bad Request' },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
        },
        description: 'Forbidden',
      },
      '404': { description: 'Not Found' },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ OAuth2: ['all'] }],
    summary: 'Item Types',
    tags: ['other'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        group_id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
