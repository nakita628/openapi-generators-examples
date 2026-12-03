import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const formHandler = new Hono().put(
  '/form/primitive',
  describeRoute({
    operationId: 'encoding_form',
    summary: 'Form style serialization',
    description: 'Form style serialization',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'form',
    type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
