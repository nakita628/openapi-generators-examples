import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GenesisContentSchema,
  _400Response,
  _403Response,
  _418Response,
  _429Response,
  _500Response,
} from '../components'

export const genesisHandler = new Hono().get(
  '/genesis',
  describeRoute({
    tags: ['Cardano » Ledger'],
    summary: 'Blockchain genesis',
    description: 'Return the information about blockchain genesis.',
    responses: {
      '200': {
        description: 'Return the genesis parameters.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenesisContentSchema)) },
        },
      },
      '400': _400Response,
      '403': _403Response,
      '418': _418Response,
      '429': _429Response,
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
