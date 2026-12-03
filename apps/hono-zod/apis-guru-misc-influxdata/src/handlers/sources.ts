import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SourceSchema } from '../components'

export const sourcesHandler = new Hono()
  .get(
    '/sources',
    sValidator('query', z.object({ org: z.string().exactOptional() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sources',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', SourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID',
    sValidator('param', z.object({ sourceID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sources/:sourceID',
    sValidator('param', z.object({ sourceID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sources/:sourceID',
    sValidator('param', z.object({ sourceID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', SourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/buckets',
    sValidator('param', z.object({ sourceID: z.string() })),
    sValidator('query', z.object({ org: z.string().exactOptional() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sources/:sourceID/health',
    sValidator('param', z.object({ sourceID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
