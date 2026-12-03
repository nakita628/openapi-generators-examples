import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ type: z.string() })),
    validator(
      'form',
      z.object({
        data: z.string().exactOptional(),
        links: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('param', z.object({ type: z.string() })),
    validator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
