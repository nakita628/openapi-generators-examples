import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExudeResponseBeanSchema } from '../components'

export const exudeHandler = new Hono()
  .post(
    '/exude/:type/data',
    describeRoute({
      operationId: 'filterStoppings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExudeResponseBeanSchema) } },
          description: 'Exude response',
        },
      },
      summary: 'Filter the stopping words from the provided input data or links',
      tags: ['exude'],
    }),
    validator('param', type({ type: 'string' })),
    validator(
      'form',
      type({
        'data?': 'string',
        'links?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exude/:type/file',
    describeRoute({
      operationId: 'filterFileDataStoppings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ExudeResponseBeanSchema) } },
          description: 'model response',
        },
      },
      summary: 'Filter the stopping words from the provided input file',
      tags: ['exude'],
    }),
    validator('param', type({ type: 'string' })),
    validator('form', type({ 'file?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
