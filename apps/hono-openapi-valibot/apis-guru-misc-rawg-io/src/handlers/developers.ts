import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DeveloperSchema, DeveloperSingleSchema } from '../components'

export const developersHandler = new Hono()
  .get(
    '/developers',
    describeRoute({
      description: '',
      operationId: 'developers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(DeveloperSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get a list of game developers.',
      tags: ['developers'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/developers/:id',
    describeRoute({
      description: '',
      operationId: 'developers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeveloperSingleSchema) } },
          description: '',
        },
      },
      summary: 'Get details of the developer.',
      tags: ['developers'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
