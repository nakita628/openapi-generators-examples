import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const wirelessDeviceImportTaskIdHandler = new Hono().get(
  '/wireless_device_import_task#id',
  sValidator(
    'query',
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'status?': "'INITIALIZED' | 'PENDING' | 'ONBOARDED' | 'FAILED'",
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
