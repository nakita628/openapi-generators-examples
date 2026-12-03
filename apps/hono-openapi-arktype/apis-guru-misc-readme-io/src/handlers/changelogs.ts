import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
    validator('param', type({ slug: 'string' })),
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
    validator('param', type({ slug: 'string' })),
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
    validator('param', type({ slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
