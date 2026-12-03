import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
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
    validator('param', z.object({ slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
