import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CardSchema, CardResumeSchema } from '../components'

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      description: 'desc',
      operationId: 'cards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CardSchema)) },
          },
          description: 'successful operation',
        },
        '404': { description: "The Card doesn't exist" },
      },
      summary: 'Finds Card by Global ID',
      tags: ['cards'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ cardId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
