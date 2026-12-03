import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const dexIdsHandler = new Hono()
  .get(
    '/dex-ids',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string[]')) } },
          description: 'List all possible Pokemon(s) Pokédex Ids that appeared in the TCG',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dex-ids/:dexId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(CardResumeSchema).array()) } },
          description: 'Get the cards containing the specified dexId',
        },
        '404': { description: 'no cards contain the specified dexID' },
      },
      tags: ['filters'],
    }),
    validator('param', type({ dexId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
