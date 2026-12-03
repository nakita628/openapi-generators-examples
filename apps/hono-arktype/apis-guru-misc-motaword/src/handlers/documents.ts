import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ListOrderTypeSchema,
  UseAsDraftPayloadSchema,
  UseAsRegularPayloadSchema,
} from '../components'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      type({
        'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'type_filter?':
          "'ALL' | 'TEXT_DOCUMENTS' | 'PRESENTATIONS' | 'SPREADSHEETS' | 'PDFS' | 'IMAGES' | 'SUBTITLES' | 'DESIGNS' | 'LOCALIZATION' | 'WEB' | 'STYLE_GUIDES' | 'GLOSSARIES'",
        'language_code?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'order_by?': "'id' | 'updated_at' | 'created_at' | 'name'",
        'order_type?': ListOrderTypeSchema,
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/documents/subjects', (c) => { throw new Error('Not implemented') })
  .get('/documents/:documentId', sValidator('param', type({ documentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/documents/:documentId/progress',
    sValidator(
      'param',
      type({
        documentId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/regenerate_preview',
    sValidator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:documentId/similars',
    sValidator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'with[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'preview' | 'editors'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/use_as_draft',
    sValidator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UseAsDraftPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:documentId/use_as_regular',
    sValidator(
      'param',
      type({
        documentId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    sValidator('json', UseAsRegularPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
