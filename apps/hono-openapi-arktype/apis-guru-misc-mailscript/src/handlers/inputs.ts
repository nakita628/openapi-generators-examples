import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponseSchema, GetAllInputsResponseSchema } from '../components'

export const inputsHandler = new Hono().get(
  '/inputs',
  describeRoute({
    description: '',
    operationId: 'getAllInputs',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GetAllInputsResponseSchema) } },
        description: 'successful operation',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Invalid input',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Bad credentials',
      },
    },
    summary: 'Get all inputs you have access to',
    tags: ['inputs'],
  }),
  validator('query', type({ 'name?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
