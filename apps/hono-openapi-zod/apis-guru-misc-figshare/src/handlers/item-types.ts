import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorMessageSchema, ItemTypeSchema } from '../components'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  describeRoute({
    description:
      'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
    operationId: 'item_types_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ItemTypeSchema)) } },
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
    z.object({ group_id: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
