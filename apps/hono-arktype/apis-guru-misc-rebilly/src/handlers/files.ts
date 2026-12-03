import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  FileSchema,
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  ResourceIdSchema,
} from '../components'

export const filesHandler = new Hono()
  .get(
    '/files',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': 'string',
        'q?': 'string',
        'expand?': 'string',
        'fields?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files',
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    sValidator('json', type(FileCreateFromInlineSchema).or(FileCreateFromUrlSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    sValidator('json', FileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id/download',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator(
      'query',
      type({ 'imageSize?': type('string').and(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/) }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:id/download:extension',
    sValidator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        extension: "'.png' | '.jpg' | '.gif'",
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
