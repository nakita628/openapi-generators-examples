import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ChangelogSchema } from '../components'

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    describeRoute({
      operationId: 'getChangelogs',
      summary: 'Get changelogs',
      description: 'Returns a list of changelogs.',
      tags: ['Changelog'],
      responses: {
        '200': {
          description: 'The list of changelogs.',
          headers: {
            Link: { $ref: '#/components/headers/link' },
            'x-total-count': { $ref: '#/components/headers/x-total-count' },
          },
        },
      },
      security: [{ apiKey: [] }],
    }),
    validator(
      'query',
      v.object({
        perPage: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changelogs',
    describeRoute({
      operationId: 'createChangelog',
      summary: 'Create changelog',
      description: 'Create a new changelog entry.',
      tags: ['Changelog'],
      responses: {
        '201': { description: 'The changelog was successfully created.' },
        '400': { description: 'There was a validation error during creation.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('json', ChangelogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'getChangelog',
      summary: 'Get changelog',
      description: 'Returns the changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '200': { description: 'The changelog exists and has been returned.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'updateChangelog',
      summary: 'Update changelog',
      description: 'Update a changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '200': { description: 'The changelog was successfully updated.' },
        '400': { description: 'There was a validation error during update.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', v.object({ slug: v.string() })),
    validator('json', ChangelogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changelogs/:slug',
    describeRoute({
      operationId: 'deleteChangelog',
      summary: 'Delete changelog',
      description: 'Delete the changelog with this slug.',
      tags: ['Changelog'],
      responses: {
        '204': { description: 'The changelog was successfully updated.' },
        '404': { description: 'There is no changelog with that slug.' },
      },
      security: [{ apiKey: [] }],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
