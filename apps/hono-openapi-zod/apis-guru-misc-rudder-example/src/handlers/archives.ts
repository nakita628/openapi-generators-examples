import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const archivesHandler = new Hono()
  .get(
    '/archives/export',
    describeRoute({
      description:
        'Get a ZIP archive or rules, directives, techniques and groups with optionally their dependencies',
      operationId: 'export',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
          description: 'A zip archive with the queried content.',
        },
      },
      summary: 'Get a ZIP archive of the requested items and their dependencies',
      tags: ['Archives'],
    }),
    validator(
      'query',
      z.object({
        rules: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        directives: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        techniques: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all (default)', 'none', 'directives', 'techniques', 'groups'])),
          )
          .exactOptional(),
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
                z.object({
                  action: z.literal('import').meta({ description: 'The id of the action' }),
                  data: z
                    .object({ archiveImported: z.boolean().exactOptional() })
                    .meta({ description: 'Details about archive import process' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        archive: z
          .file()
          .meta({
            description:
              'The ZIP archive file containing policies in a conventional layout and serialization format',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
