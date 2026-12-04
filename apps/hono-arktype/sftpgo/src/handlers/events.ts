import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EventProtocolsSchema,
  FsEventActionSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events/fs',
    sValidator(
      'query',
      type({
        'start_timestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end_timestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(FsEventActionSchema).array(),
        ),
        'username?': 'string',
        'ip?': 'string',
        'ssh_cmd?': 'string',
        'fs_provider?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2 | 3 | 4 | 5 | 6')
          .describe(
            'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
          ),
        'bucket?': 'string',
        'endpoint?': 'string',
        'protocols?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventProtocolsSchema).array(),
        ),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3')
              .describe(
                'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
              ),
          ).array(),
        ),
        'instance_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'from_id?': 'string',
        'role?': 'string',
        'csv_export?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/provider',
    sValidator(
      'query',
      type({
        'start_timestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end_timestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'actions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ProviderEventActionSchema).array(),
        ),
        'username?': 'string',
        'ip?': 'string',
        'object_name?': 'string',
        'object_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ProviderEventObjectTypeSchema).array(),
        ),
        'instance_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'from_id?': 'string',
        'role?': 'string',
        'csv_export?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'omit_object_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/logs',
    sValidator(
      'query',
      type({
        'start_timestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'end_timestamp?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'events?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('1 | 2 | 3 | 4 | 5')
              .describe(
                'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
              ),
          ).array(),
        ),
        'username?': 'string',
        'ip?': 'string',
        'protocols?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(EventProtocolsSchema).array(),
        ),
        'instance_ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'from_id?': 'string',
        'role?': 'string',
        'csv_export?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
