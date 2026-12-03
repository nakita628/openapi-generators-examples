import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    describeRoute({
      description:
        'Get a ZIP archive or rules, directives, techniques and groups with optionally their dependencies',
      operationId: 'export',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: 'A zip archive with the queried content.',
        },
      },
      summary: 'Get a ZIP archive of the requested items and their dependencies',
      tags: ['Archives'],
    }),
    validator(
      'query',
      type({
        'rules?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'directives?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'techniques?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'groups?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all (default)' | 'none' | 'directives' | 'techniques' | 'groups'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/archives/import',
    describeRoute({
      description:
        'Import a ZIP archive of techniques, directives, groups and rules in a saved in a normalized format into Rudder',
      operationId: 'import',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  action: type("'import'").describe('The id of the action'),
                  data: type({ 'archiveImported?': 'boolean' }).describe(
                    'Details about archive import process',
                  ),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
              ),
            },
          },
          description: 'Archive imported',
        },
      },
      summary: 'Import a ZIP archive of policies into Rudder',
      tags: ['Archives'],
    }),
    validator(
      'form',
      type({
        'archive?': type('File').describe(
          'The ZIP archive file containing policies in a conventional layout and serialization format',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
