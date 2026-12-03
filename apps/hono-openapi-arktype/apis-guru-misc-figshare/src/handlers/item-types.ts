import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorMessageSchema, ItemTypeSchema } from '../components'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  describeRoute({
    description:
      'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
    operationId: 'item_types_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(ItemTypeSchema).array()) } },
        description: 'OK. An array of item types',
      },
      '400': { description: 'Bad Request' },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorMessageSchema) } },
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
    type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
