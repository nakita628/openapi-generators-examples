import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const dexIdsHandler = new Hono()
  .get(
    '/dex-ids',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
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
          content: { 'application/json': { schema: resolver(v.array(CardResumeSchema)) } },
          description: 'Get the cards containing the specified dexId',
        },
        '404': { description: 'no cards contain the specified dexID' },
      },
      tags: ['filters'],
    }),
    validator('param', v.object({ dexId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
