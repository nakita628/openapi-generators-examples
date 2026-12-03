import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    records: v.array(
                      v.partial(
                        v.object({
                          'your-properties': v.pipe(
                            v.string(),
                            v.description('The data Nango synced in for you'),
                            v.metadata({
                              examples: [
                                'Your synced data, in the schema you (or Nango) defined in script',
                              ],
                            }),
                          ),
                          _nango_metadata: v.partial(
                            v.object({
                              deleted_at: v.pipe(
                                v.union([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.null(),
                                ]),
                                v.description(
                                  'The timestamp at which Nango detected the record as deleted',
                                ),
                              ),
                              last_action: v.pipe(
                                v.picklist(['ADDED', 'UPDATED', 'DELETED']),
                                v.description('The last action seen on this record'),
                              ),
                              first_seen_at: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('The timestamp at which Nango first saw this record'),
                                v.metadata({ examples: ['2023-09-18T15:20:35.941305+00:00'] }),
                              ),
                              last_modified_at: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'The timestamp at which Nango last detected a change to this record',
                                ),
                                v.metadata({ examples: ['2023-09-18T15:20:35.941305+00:00'] }),
                              ),
                              cursor: v.pipe(
                                v.string(),
                                v.description(
                                  'The current cursor of the record. Use this to fetch records updated after this record',
                                ),
                                v.metadata({
                                  examples: [
                                    'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                                  ],
                                }),
                              ),
                              pruned_at: v.pipe(
                                v.union([
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.null(),
                                ]),
                                v.description(
                                  'The timestamp at which the record payload was pruned (emptied)',
                                ),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_cursor: v.pipe(
                      v.string(),
                      v.description('The base64-encoded cursor for pagination'),
                      v.metadata({
                        examples: [
                          'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
                        ],
                      }),
                    ),
                  }),
                ),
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
      v.object({
        model: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filter: v.optional(v.picklist(['added', 'updated', 'deleted'])),
        modified_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        delta: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
        ),
        variant: v.optional(v.string()),
      }),
    ),
    validator(
      'header',
      v.object({ 'connection-id': v.string(), 'provider-config-key': v.string() }),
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
                v.object({
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of records pruned in this request'),
                    v.metadata({ examples: [150] }),
                  ),
                  has_more: v.pipe(
                    v.boolean(),
                    v.description(
                      'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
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
      v.object({ 'connection-id': v.string(), 'provider-config-key': v.string() }),
    ),
    validator(
      'json',
      v.object({
        model: v.pipe(v.string(), v.description('The data model to prune records from')),
        variant: v.optional(v.pipe(v.string(), v.description('The variant of the model'))),
        until_cursor: v.pipe(
          v.string(),
          v.description(
            'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
            v.description(
              'The maximum number of records to prune in this request. Defaults to 1000.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
