import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BounceSchema } from '../components'

export const bouncesHandler = new Hono()
  .get(
    '/bounces',
    describeRoute({
      description: 'handles retrieval of bounce records.',
      operationId: 'getBounces',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'list of bounce records',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z
                    .object({
                      results: z.array(BounceSchema).exactOptional(),
                      query: z.string().exactOptional(),
                      total: z.int().exactOptional(),
                      per_page: z.int().exactOptional(),
                      page: z.int().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        campaign_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        source: z.string().exactOptional(),
        order_by: z.enum(['email', 'campaign_name', 'source', 'created_at']).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bounces',
    describeRoute({
      description: 'handles deletion of bounce records.',
      operationId: 'deleteBounces',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ all: z.stringbool().exactOptional(), id: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bounces/:id',
    describeRoute({
      description: 'handles retrieval of bounce record by id',
      operationId: 'getBounceById',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'bounce object',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: BounceSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bounces/:id',
    describeRoute({
      description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
      operationId: 'deleteBounceById',
      tags: ['Bounces'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
