import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const topicsHandler = new Hono().post(
  '/topics/:topic',
  sValidator('param', z.object({ topic: z.string() })),
  sValidator(
    'query',
    z.object({
      qos: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1),
        )
        .exactOptional(),
      retain: z.stringbool().exactOptional(),
      contentType: z.string().exactOptional(),
      responseTopic: z.string().exactOptional(),
      messageExpiry: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-mqtt5-user-properties': z.string().exactOptional(),
      'x-amz-mqtt5-payload-format-indicator': z
        .enum(['UNSPECIFIED_BYTES', 'UTF8_DATA'])
        .exactOptional(),
      'x-amz-mqtt5-correlation-data': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      payload: z
        .string()
        .meta({
          description:
            '<p>The message body. MQTT accepts text, binary, and empty (null) message payloads.</p> <p>Publishing an empty (null) payload with <b>retain</b> = <code>true</code> deletes the retained message identified by <b>topic</b> from Amazon Web Services IoT Core.</p>',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
