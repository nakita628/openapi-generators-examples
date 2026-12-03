import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserCompanySchema } from '../components'

export const userCompanyHandler = new Hono()
  .get(
    '/user-company/:user-companyID/name',
    sValidator(
      'param',
      v.object({
        'user-companyID': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-company/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user-company/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'cache-control': v.optional(v.string()),
        'user-agent': v.string(),
        'x-bunq-language': v.optional(v.string()),
        'x-bunq-region': v.optional(v.string()),
        'x-bunq-client-request-id': v.optional(v.string()),
        'x-bunq-geolocation': v.optional(v.string()),
        'x-bunq-client-authentication': v.string(),
      }),
    ),
    sValidator('json', UserCompanySchema),
    (c) => { throw new Error('Not implemented') },
  )
