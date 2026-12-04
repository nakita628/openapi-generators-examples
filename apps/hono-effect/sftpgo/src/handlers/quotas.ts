import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { QuotaUsageSchema, TransferQuotaUsageSchema } from '../components'

export const quotasHandler = new Hono()
  .get('/quotas/users/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/users/:username/scan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['add', 'reset']).annotate({
              description:
                'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
              jsonSchemaExamples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuotaUsageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/transfer-usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['add', 'reset']).annotate({
              description:
                'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
              jsonSchemaExamples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferQuotaUsageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/quotas/folders/scans', (c) => { throw new Error('Not implemented') })
  .post(
    '/quotas/folders/:name/scan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/folders/:name/usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['add', 'reset']).annotate({
              description:
                'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
              jsonSchemaExamples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuotaUsageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
