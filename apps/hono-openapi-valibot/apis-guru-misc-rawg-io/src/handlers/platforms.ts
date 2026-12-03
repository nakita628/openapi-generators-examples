import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PlatformSchema),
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
      v.partial(
        v.object({
          ordering: v.string(),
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
    '/platforms/lists/parents',
    describeRoute({
      description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
      operationId: 'platforms_lists_parents_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PlatformParentSingleSchema),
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
      v.partial(
        v.object({
          ordering: v.string(),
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
