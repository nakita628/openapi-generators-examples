import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PhoneNumberTypeSchema, PhoneNumberCountryCodeSchema } from '../components'

export const phoneNumbersSummaryHandler = new Hono().get(
  '/phone-numbers-summary/:InstanceId',
  sValidator(
    'param',
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    }),
  ),
  sValidator(
    'query',
    type({
      'phoneNumberTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PhoneNumberTypeSchema).array()).and(type('unknown[] <= 2')),
      ),
      'phoneNumberCountryCodes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(PhoneNumberCountryCodeSchema).array()).and(type('unknown[] <= 10')),
      ),
      'nextToken?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'MaxResults?': 'string',
      'NextToken?': 'string',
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
