import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ArticleSchema } from '../components'

export const contentHandler = new Hono()
  .get(
    '/content/:source/:section.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  copyright: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z.array(ArticleSchema).exactOptional(),
                  status: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'An array of Articles',
        },
      },
    }),
    validator('param', z.object({ source: z.enum(['all', 'nyt', 'iht']), section: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content/:source/:section/:time-period.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  copyright: z.string().exactOptional(),
                  num_results: z.int().exactOptional(),
                  results: z.array(ArticleSchema).exactOptional(),
                  status: z.string().exactOptional(),
                }),
              ),
            },
          },
          description: 'An array of Articles',
        },
      },
    }),
    validator(
      'param',
      z.object({
        source: z.enum(['all', 'nyt', 'iht']),
        section: z.string(),
        'time-period': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
