import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NewAddressSchema, NewAddressRequestSchema } from '../components'

export const newAddressHandler = new Hono().post(
  '/newAddress',
  describeRoute({
    deprecated: false,
    description:
      "Generates a new ethereum addresses you can use to send or receive funds. Do not lose the password! We can't restore access to an address if you lose it.",
    operationId: 'newAddress',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
              ok: true,
              password: 'padN39QkRA2hJ',
            },
            schema: resolver(NewAddressSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'newAddress',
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
  validator('json', NewAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
