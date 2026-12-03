import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ type: v.string() })),
    validator(
      'form',
      v.partial(
        v.object({
          data: v.string(),
          links: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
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
    validator('param', v.object({ type: v.string() })),
    validator('form', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
