import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CreditResponseSchema, ErreurSchema } from '../components'

export const creditHandler = new Hono().get(
  '/credit',
  describeRoute({
    description: 'Retourne le credit existant associe au compte.\n',
    operationId: 'getCredit',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { etat: { credit: '10.0' } } } },
            schema: resolver(CreditResponseSchema),
          },
        },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErreurSchema) } },
        description: 'Erreur',
      },
    },
    summary: 'Interrogation credit',
    tags: ['credit'],
  }),
  validator('query', z.object({ keyid: z.string(), credit: z.enum(['1', '2']) })),
  (c) => { throw new Error('Not implemented') },
)
