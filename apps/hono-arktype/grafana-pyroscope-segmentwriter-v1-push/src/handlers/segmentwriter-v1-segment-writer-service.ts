import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SegmentwriterV1PushRequestSchema } from '../components'

export const segmentwriterV1SegmentWriterServiceHandler = new Hono().post(
  '/segmentwriter.v1.SegmentWriterService/Push',
  sValidator(
    'header',
    type({
      'connect-protocol-version': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1')
        .describe('Define the version of the Connect protocol'),
      'connect-timeout-ms?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Define the timeout, in ms'),
    }),
  ),
  sValidator('json', SegmentwriterV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
