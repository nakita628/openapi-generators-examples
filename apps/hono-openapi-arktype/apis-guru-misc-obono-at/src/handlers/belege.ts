import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BelegSchema } from '../components'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  describeRoute({
    description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(BelegSchema) } },
        description: 'The requested `Beleg` resource.',
      },
      '404': { description: 'The requested `Beleg` resource does not exist.' },
    },
    security: [],
    tags: ['beleg'],
  }),
  validator('param', type({ belegUuid: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
