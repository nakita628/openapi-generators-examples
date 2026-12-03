import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CardSchema, CardResumeSchema } from '../components'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      description: 'desc',
      operationId: 'cards',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(CardResumeSchema)) } },
          description: '',
        },
      },
      summary: 'fetch the list of cards',
      tags: ['cards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:cardId',
    describeRoute({
      description: 'Find a defined card thatusing its global id',
      operationId: 'findPetsByTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardSchema) } },
          description: 'successful operation',
        },
        '404': { description: "The Card doesn't exist" },
      },
      summary: 'Finds Card by Global ID',
      tags: ['cards'],
    }),
    validator('param', v.object({ cardId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
