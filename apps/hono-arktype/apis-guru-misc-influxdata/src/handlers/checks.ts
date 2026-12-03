import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CheckSchema, CheckPatchSchema, LabelMappingSchema, PostCheckSchema } from '../components'

export const checksHandler = new Hono()
  .get(
    '/checks',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        orgID: 'string',
      }),
    ),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/checks', sValidator('json', PostCheckSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/checks/:checkID',
    sValidator('param', type({ checkID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checks/:checkID',
    sValidator('param', type({ checkID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', CheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID',
    sValidator('param', type({ checkID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checks/:checkID',
    sValidator('param', type({ checkID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', CheckPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/labels',
    sValidator('param', type({ checkID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checks/:checkID/labels',
    sValidator('param', type({ checkID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID/labels/:labelID',
    sValidator('param', type({ checkID: 'string', labelID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/query',
    sValidator('param', type({ checkID: 'string' })),
    sValidator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
