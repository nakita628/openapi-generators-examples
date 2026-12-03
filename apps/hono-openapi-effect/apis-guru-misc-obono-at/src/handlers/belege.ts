import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BelegSchema } from '../components'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  describeRoute({
    description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BelegSchema)) },
        },
        description: 'The requested `Beleg` resource.',
      },
      '404': { description: 'The requested `Beleg` resource does not exist.' },
    },
    security: [],
    tags: ['beleg'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
