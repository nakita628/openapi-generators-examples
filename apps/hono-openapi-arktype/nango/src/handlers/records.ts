import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'records?': type(
                    type({
                      'your-properties?': type('string').describe(
                        'The data Nango synced in for you',
                      ),
                      '_nango_metadata?': type({
                        'deleted_at?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe('The timestamp at which Nango detected the record as deleted'),
                        'last_action?': type("'ADDED' | 'UPDATED' | 'DELETED'").describe(
                          'The last action seen on this record',
                        ),
                        'first_seen_at?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('The timestamp at which Nango first saw this record'),
                        'last_modified_at?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe(
                          'The timestamp at which Nango last detected a change to this record',
                        ),
                        'cursor?': type('string').describe(
                          'The current cursor of the record. Use this to fetch records updated after this record',
                        ),
                        'pruned_at?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe(
                            'The timestamp at which the record payload was pruned (emptied)',
                          ),
                      }),
                    }),
                  ).array(),
                  'next_cursor?': type('string').describe(
                    'The base64-encoded cursor for pagination',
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
      'query',
      type({
        model: 'string',
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': "'added' | 'updated' | 'deleted'",
        'modified_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'delta?': 'string',
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'variant?': 'string',
      }),
    ),
    validator('header', type({ 'connection-id': 'string', 'provider-config-key': 'string' })),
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
                type({
                  count: type('number.integer').describe(
                    'The number of records pruned in this request',
                  ),
                  has_more: type('boolean').describe(
                    'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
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
    validator('header', type({ 'connection-id': 'string', 'provider-config-key': 'string' })),
    validator(
      'json',
      type({
        model: type('string').describe('The data model to prune records from'),
        'variant?': type('string').describe('The variant of the model'),
        until_cursor: type('string').describe(
          'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 10000').describe(
          'The maximum number of records to prune in this request. Defaults to 1000.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
