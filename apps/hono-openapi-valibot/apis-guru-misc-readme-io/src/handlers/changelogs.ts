import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ChangelogSchema } from '../components'

export const changelogsHandler = new Hono()
  .get(
    '/changelogs',
    describeRoute({
      description: 'Returns a list of changelogs associated with the project API key',
      operationId: 'getChangelogs',
      responses: {
        '200': { description: 'OK', headers: { Link: { $ref: '#/components/headers/link' } } },
      },
      security: [{ apiKey: [] }],
      summary: 'Get changelogs',
      tags: ['Changelog'],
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
      description: 'Create a new changelog inside of this project',
      operationId: 'createChangelog',
      responses: {
        '201': { description: 'The changelog has successfully been created' },
        '400': { description: 'There was a validation error during creation' },
      },
      security: [{ apiKey: [] }],
      summary: 'Create changelog',
      tags: ['Changelog'],
    }),
    validator('json', ChangelogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/changelogs/:slug',
    describeRoute({
      description: 'Returns the changelog with this slug',
      operationId: 'getChangelog',
      responses: {
        '200': { description: 'The changelog exists and has been returned' },
        '404': { description: 'There is no changelog with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Get changelog',
      tags: ['Changelog'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/changelogs/:slug',
    describeRoute({
      description: 'Update a changelog with this slug',
      operationId: 'updateChangelog',
      responses: {
        '200': { description: 'The changelog has successfully been updated' },
        '400': { description: 'There was a validation error during update' },
        '404': { description: 'There is no changelog with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Update changelog',
      tags: ['Changelog'],
    }),
    validator('param', v.object({ slug: v.string() })),
    validator('json', ChangelogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changelogs/:slug',
    describeRoute({
      description: 'Delete the changelog with this slug',
      operationId: 'deleteChangelog',
      responses: {
        '204': { description: 'The changelog has successfully been updated' },
        '404': { description: 'There is no changelog with that slug' },
      },
      security: [{ apiKey: [] }],
      summary: 'Delete changelog',
      tags: ['Changelog'],
    }),
    validator('param', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
