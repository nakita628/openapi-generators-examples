import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PlatformSchema, PlatformParentSingleSchema, PlatformSingleSchema } from '../components'

export const platformsHandler = new Hono()
  .get(
    '/platforms',
    describeRoute({
      description: '',
      operationId: 'platforms_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PlatformSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of video game platforms.',
      tags: ['platforms'],
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platforms/lists/parents',
    describeRoute({
      description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
      operationId: 'platforms_lists_parents_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PlatformParentSingleSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of parent platforms.',
      tags: ['platforms'],
    }),
    validator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platforms/:id',
    describeRoute({
      description: '',
      operationId: 'platforms_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PlatformSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the platform.',
      tags: ['platforms'],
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
