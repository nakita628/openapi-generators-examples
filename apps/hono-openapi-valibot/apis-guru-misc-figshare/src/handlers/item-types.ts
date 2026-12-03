import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorMessageSchema, ItemTypeSchema } from '../components'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  describeRoute({
    description:
      'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
    operationId: 'item_types_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(ItemTypeSchema)) } },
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
    v.object({
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        '0',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
