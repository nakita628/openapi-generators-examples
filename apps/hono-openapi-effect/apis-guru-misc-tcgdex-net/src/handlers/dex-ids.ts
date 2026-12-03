import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CardResumeSchema } from '../components'

export const dexIdsHandler = new Hono()
  .get(
    '/dex-ids',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CardResumeSchema))),
            },
          },
          description: 'Get the cards containing the specified dexId',
        },
        '404': { description: 'no cards contain the specified dexID' },
      },
      tags: ['filters'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dexId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
