import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PersonSchema, PersonSingleSchema } from '../components'

export const creatorsHandler = new Hono()
  .get(
    '/creators',
    describeRoute({
      description: '',
      operationId: 'creators_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PersonSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of game creators.',
      tags: ['creators'],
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
    '/creators/:id',
    describeRoute({
      description: '',
      operationId: 'creators_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PersonSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the creator.',
      tags: ['creators'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
