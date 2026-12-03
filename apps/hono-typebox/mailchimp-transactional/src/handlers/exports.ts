import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
} from '../components'

export const exportsHandler = new Hono()
  .post('/exports/info', tbValidator('json', ExportsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/list', tbValidator('json', ExportsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/rejects', tbValidator('json', ExportsRejectsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/whitelist', tbValidator('json', ExportsWhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/allowlist', tbValidator('json', ExportsAllowlistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/activity', tbValidator('json', ExportsActivityRequestSchema), (c) => { throw new Error('Not implemented') })
