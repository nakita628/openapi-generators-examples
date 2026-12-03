import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collaborationWhitelistEntriesHandler = new Hono()
  .get(
    '/collaboration_whitelist_entries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collaboration_whitelist_entries',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.Literals(['inbound', 'outbound', 'both']).annotate({
            description: 'The direction in which to allow collaborations.',
            jsonSchemaExamples: ['inbound'],
          }),
          domain: Schema.String.annotate({
            description: 'The domain to add to the list of allowed domains.',
            jsonSchemaExamples: ['example.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collaboration_whitelist_entry_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collaboration_whitelist_entry_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
