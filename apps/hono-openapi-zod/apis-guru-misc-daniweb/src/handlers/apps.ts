import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EndpointGetAppsSchema, EndpointGetAppsIDSchema } from '../components'

export const appsHandler = new Hono()
  .get(
    '/apps',
    describeRoute({
      description: 'Fetch all Daniapps that are currently in production mode.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAppsSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['apps'],
    }),
    validator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:ID',
    describeRoute({
      description: 'Fetch an array of Daniapps that are currently in production mode.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetAppsIDSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['apps'],
    }),
    validator(
      'param',
      z.object({
        ID: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32().min(1),
              ),
            )
            .max(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
