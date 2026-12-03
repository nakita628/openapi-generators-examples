import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PersonSchema),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
