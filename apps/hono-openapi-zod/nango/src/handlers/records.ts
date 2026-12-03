import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

export const recordsHandler = new Hono()
  .get(
    '/records',
    describeRoute({
      summary: 'Get synced records',
      description: 'Returns data synced with Nango Sync',
      responses: {
        '200': {
          description: 'Successfully returned records',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  records: z
                    .array(
                      z.object({
                        'your-properties': z
                          .string()
                          .meta({
                            description: 'The data Nango synced in for you',
                            examples: [
                              'Your synced data, in the schema you (or Nango) defined in script',
                            ],
                          })
                          .exactOptional(),
                        _nango_metadata: z
                          .object({
                            deleted_at: z
                              .union([z.iso.datetime({ offset: true }), z.null()])
                              .meta({
                                description:
                                  'The timestamp at which Nango detected the record as deleted',
                              })
                              .exactOptional(),
                            last_action: z
                              .enum(['ADDED', 'UPDATED', 'DELETED'])
                              .meta({ description: 'The last action seen on this record' })
                              .exactOptional(),
                            first_seen_at: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description: 'The timestamp at which Nango first saw this record',
                                examples: ['2023-09-18T15:20:35.941305+00:00'],
                              })
                              .exactOptional(),
                            last_modified_at: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The timestamp at which Nango last detected a change to this record',
                                examples: ['2023-09-18T15:20:35.941305+00:00'],
                              })
                              .exactOptional(),
                            cursor: z
                              .string()
                              .meta({
                                description:
                                  'The current cursor of the record. Use this to fetch records updated after this record',
                                examples: [
                                  'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                                ],
                              })
                              .exactOptional(),
                            pruned_at: z
                              .union([z.iso.datetime({ offset: true }), z.null()])
                              .meta({
                                description:
                                  'The timestamp at which the record payload was pruned (emptied)',
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  next_cursor: z
                    .string()
                    .meta({
                      description: 'The base64-encoded cursor for pagination',
                      examples: [
                        'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      z.object({
        model: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.enum(['added', 'updated', 'deleted']).exactOptional(),
        modified_after: z.iso.datetime({ offset: true }).exactOptional(),
        delta: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        variant: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({ 'connection-id': z.string(), 'provider-config-key': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    describeRoute({
      summary: 'Prune records',
      description:
        'Prunes synced records for a given connection and model using cursor-based pagination.\n\n**What is pruning:**\nPruning empties the record payload while preserving the record metadata.\n\n**Cursor behavior:**\nRecords are pruned up to and including the specified cursor.',
      responses: {
        '200': {
          description: 'Successfully pruned records',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z
                    .int()
                    .meta({
                      description: 'The number of records pruned in this request',
                      examples: [150],
                    }),
                  has_more: z
                    .boolean()
                    .meta({
                      description:
                        'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
                      examples: [true],
                    }),
                }),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'header',
      z.object({ 'connection-id': z.string(), 'provider-config-key': z.string() }),
    ),
    validator(
      'json',
      z.object({
        model: z.string().meta({ description: 'The data model to prune records from' }),
        variant: z.string().meta({ description: 'The variant of the model' }).exactOptional(),
        until_cursor: z
          .string()
          .meta({
            description:
              'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          }),
        limit: z
          .int()
          .min(1)
          .max(10000)
          .meta({
            description:
              'The maximum number of records to prune in this request. Defaults to 1000.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
