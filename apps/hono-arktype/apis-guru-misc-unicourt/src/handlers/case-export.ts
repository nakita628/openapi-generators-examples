import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const caseExportHandler = new Hono()
  .get(
    '/caseExport/callbacks',
    sValidator(
      'query',
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        'status?': "'IN_PROGRESS' | 'COMPLETE' | 'FAILURE'",
        'pageNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/callbacks/:caseExportCallbackId',
    sValidator(
      'param',
      type({
        caseExportCallbackId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseExport/:caseId',
    sValidator(
      'param',
      type({
        caseId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
