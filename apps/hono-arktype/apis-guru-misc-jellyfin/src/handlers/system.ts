import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MediaEncoderPathDtoSchema, ServerConfigurationSchema } from '../components'

export const systemHandler = new Hono()
  .get(
    '/System/ActivityLog/Entries',
    sValidator(
      'query',
      type({
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'minDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Optional. The minimum date. Format = ISO.'),
        'hasUserId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter log entries if it has user id, or not.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Configuration', (c) => { throw new Error('Not implemented') })
  .post('/System/Configuration', sValidator('json', ServerConfigurationSchema), (c) => { throw new Error('Not implemented') })
  .get('/System/Configuration/MetadataOptions/Default', (c) => { throw new Error('Not implemented') })
  .get(
    '/System/Configuration/:key',
    sValidator('param', type({ key: type('string').describe('Configuration key.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/System/Configuration/:key',
    sValidator('param', type({ key: type('string').describe('Configuration key.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/System/Endpoint', (c) => { throw new Error('Not implemented') })
  .get('/System/Info', (c) => { throw new Error('Not implemented') })
  .get('/System/Info/Public', (c) => { throw new Error('Not implemented') })
  .get('/System/Logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/System/Logs/Log',
    sValidator(
      'query',
      type({ name: type('string').describe('The name of the log file to get.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/System/MediaEncoder/Path', sValidator('json', MediaEncoderPathDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Ping', (c) => { throw new Error('Not implemented') })
  .post('/System/Restart', (c) => { throw new Error('Not implemented') })
  .post('/System/Shutdown', (c) => { throw new Error('Not implemented') })
  .get('/System/WakeOnLanInfo', (c) => { throw new Error('Not implemented') })
