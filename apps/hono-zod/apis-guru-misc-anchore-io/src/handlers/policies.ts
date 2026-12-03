import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PolicyBundleSchema, PolicyBundleRecordSchema } from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies',
    sValidator('query', z.object({ detail: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    sValidator('json', PolicyBundleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/:policyId',
    sValidator('param', z.object({ policyId: z.string() })),
    sValidator('query', z.object({ detail: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:policyId',
    sValidator('param', z.object({ policyId: z.string() })),
    sValidator('query', z.object({ active: z.stringbool().exactOptional() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    sValidator('json', PolicyBundleRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:policyId',
    sValidator('param', z.object({ policyId: z.string() })),
    sValidator('header', z.object({ 'x-anchore-account': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
