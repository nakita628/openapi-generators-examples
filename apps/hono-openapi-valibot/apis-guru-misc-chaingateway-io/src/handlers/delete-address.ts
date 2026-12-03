import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeleteAddressSchema, DeleteAddressRequestSchema } from '../components'

export const deleteAddressHandler = new Hono().post(
  '/deleteAddress',
  describeRoute({
    deprecated: false,
    description: 'Deletes an existing ethereum address. Be careful when using this function.',
    operationId: 'deleteAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              deleted: true,
              ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
              ok: true,
            },
            schema: resolver(DeleteAddressSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'deleteAddress',
    tags: ['Address Requests'],
  }),
  validator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  validator('json', DeleteAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
