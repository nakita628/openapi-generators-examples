import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    describeRoute({
      description:
        'Get a ZIP archive or rules, directives, techniques and groups with optionally their dependencies',
      operationId: 'export',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'A zip archive with the queried content.',
        },
      },
      summary: 'Get a ZIP archive of the requested items and their dependencies',
      tags: ['Archives'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          rules: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          directives: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          techniques: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          groups: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
          ),
        }),
      ),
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
                v.object({
                  action: v.pipe(v.literal('import'), v.description('The id of the action')),
                  data: v.pipe(
                    v.partial(v.object({ archiveImported: v.boolean() })),
                    v.description('Details about archive import process'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.partial(
        v.object({
          archive: v.pipe(
            v.file(),
            v.description(
              'The ZIP archive file containing policies in a conventional layout and serialization format',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
