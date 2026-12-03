import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NetworkSchema,
  NetworkErasSchema,
  _400Response,
  _403Response,
  _404Response,
  _418Response,
  _425Response,
  _429Response,
  _500Response,
} from '../components'

export const networkHandler = new Hono()
  .get(
    '/network',
    describeRoute({
      tags: ['Cardano » Network'],
      summary: 'Network information',
      description: 'Return detailed network information.',
      responses: {
        '200': {
          description: 'Return detailed network information.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetworkSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network/eras',
    describeRoute({
      tags: ['Cardano » Network'],
      summary: 'Query summary of blockchain eras',
      description:
        'Returns start and end of each era along with\nparameters that can vary between hard forks.\n',
      responses: {
        '200': {
          description: 'Returns era summaries content.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NetworkErasSchema)) },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '404': _404Response,
        '418': _418Response,
        '425': _425Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
