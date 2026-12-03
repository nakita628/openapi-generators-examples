import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CheckSchema, CheckPatchSchema, LabelMappingSchema, PostCheckSchema } from '../components'

export const checksHandler = new Hono()
  .get(
    '/checks',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        orgID: z.string(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/checks', sValidator('json', PostCheckSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/checks/:checkID',
    sValidator('param', z.object({ checkID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checks/:checkID',
    sValidator('param', z.object({ checkID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', CheckSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID',
    sValidator('param', z.object({ checkID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/checks/:checkID',
    sValidator('param', z.object({ checkID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', CheckPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/labels',
    sValidator('param', z.object({ checkID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checks/:checkID/labels',
    sValidator('param', z.object({ checkID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checks/:checkID/labels/:labelID',
    sValidator('param', z.object({ checkID: z.string(), labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checks/:checkID/query',
    sValidator('param', z.object({ checkID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
