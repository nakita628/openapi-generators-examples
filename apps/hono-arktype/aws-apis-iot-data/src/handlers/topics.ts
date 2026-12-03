import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const topicsHandler = new Hono().post(
  '/topics/:topic',
  sValidator('param', type({ topic: 'string' })),
  sValidator(
    'query',
    type({
      'qos?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1'),
      'retain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contentType?': 'string',
      'responseTopic?': 'string',
      'messageExpiry?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-mqtt5-user-properties?': 'string',
      'x-amz-mqtt5-payload-format-indicator?': "'UNSPECIFIED_BYTES' | 'UTF8_DATA'",
      'x-amz-mqtt5-correlation-data?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      'payload?': type('string').describe(
        '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
