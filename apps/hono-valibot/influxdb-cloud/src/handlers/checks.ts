import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LabelMappingSchema, CheckPatchSchema, CheckSchema, PostCheckSchema } from '../components'

export const checksHandler = new Hono()
  .get(
    '/checks',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        orgID: v.string(),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/checks', sValidator('json', PostCheckSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/checks/:checkID',
    sValidator('param', v.object({ checkID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checks/:checkID',
    sValidator('param', v.object({ checkID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', CheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID',
    sValidator('param', v.object({ checkID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checks/:checkID',
    sValidator('param', v.object({ checkID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', CheckPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/labels',
    sValidator('param', v.object({ checkID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checks/:checkID/labels',
    sValidator('param', v.object({ checkID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID/labels/:labelID',
    sValidator('param', v.object({ checkID: v.string(), labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/query',
    sValidator('param', v.object({ checkID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
