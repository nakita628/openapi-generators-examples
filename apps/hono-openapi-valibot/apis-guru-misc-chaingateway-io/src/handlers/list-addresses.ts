import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListAddressesSchema } from '../components'

export const listAddressesHandler = new Hono().post(
  '/listAddresses',
  describeRoute({
    deprecated: false,
    description: 'Returns all ethereum addresses created with an account.',
    operationId: 'listAddresses',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              addresses: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }],
              ok: true,
            },
            schema: resolver(ListAddressesSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'listAddresses',
    tags: ['Address Requests'],
  }),
  validator(
    'header',
    v.object({
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
