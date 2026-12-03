import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WritePrecisionSchema } from '../components'

export const writeHandler = new Hono().post(
  '/write',
  sValidator(
    'query',
    type({
      org: type('string').describe('All points within batch are written to this organization.'),
      'orgID?': 'string',
      bucket: type('string').describe('All points within batch are written to this bucket.'),
      'precision?': WritePrecisionSchema,
    }),
  ),
  sValidator(
    'header',
    type({
      'zap-trace-span?': 'string',
      'content-encoding?': type("'gzip' | 'identity'").describe(
        'Specifies that the line protocol in the body is encoded with gzip or not encoded with identity.',
      ),
      'content-type?': type(
        "'text/plain' | 'text/plain; charset=utf-8' | 'application/vnd.influx.arrow'",
      ).describe('Text/plain specifies the text line protocol; charset is assumed to be utf-8.'),
      'content-length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('The length in decimal number of octets.'),
      'accept?': type("'application/json'").describe('The return format for errors.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
