import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BulkEvaluationRequestSchema, EvaluationRequestSchema } from '../components'

export const ofrepHandler = new Hono()
  .post(
    '/ofrep/v1/evaluate/flags/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', EvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ofrep/v1/evaluate/flags',
    sValidator(
      'query',
      type({
        'flagConfigEtag?': 'string',
        'flagConfigLastModified?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('header', type({ 'if-none-match?': 'string' })),
    sValidator('json', BulkEvaluationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
