import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { HyperparameterModelSchema } from '../components'

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    describeRoute({
      description: 'Get entity global hyperparameters.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(HyperparameterModelSchema) },
            'text/json': { schema: resolver(HyperparameterModelSchema) },
            'text/plain': { schema: resolver(HyperparameterModelSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Get hyperparameters',
      tags: ['Hyperparameter Management'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hyperparameter',
    describeRoute({
      description:
        'Set entity global hyperparameters. Hyperparameters can be overwritten by user and planning level (add to JSON body).',
      responses: { '200': { description: 'Success' } },
      summary: 'Set hyperparameters',
      tags: ['Hyperparameter Management'],
    }),
    validator('header', z.object({ token: z.string().exactOptional() })),
    validator('json', HyperparameterModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
