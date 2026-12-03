import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recordsHandler = new Hono()
  .get(
    '/records',
    sValidator(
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
    sValidator(
      'header',
      v.object({ 'connection-id': v.string(), 'provider-config-key': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    sValidator(
      'header',
      v.object({ 'connection-id': v.string(), 'provider-config-key': v.string() }),
    ),
    sValidator(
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
