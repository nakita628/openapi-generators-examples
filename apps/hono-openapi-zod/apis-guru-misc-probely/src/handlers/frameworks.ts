import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdSchema,
  FrameworkResponse,
  FrameworkListResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const frameworksHandler = new Hono()
  .get(
    '/frameworks/',
    describeRoute({
      responses: { '200': FrameworkListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List frameworks',
      tags: ['Frameworks'],
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/frameworks/:id/',
    describeRoute({
      responses: {
        '200': FrameworkResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve framework',
      tags: ['Frameworks'],
    }),
    validator('param', z.object({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
