import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  ExportsActivityRequestSchema,
  ExportsAllowlistRequestSchema,
  ExportsInfoRequestSchema,
  ExportsListRequestSchema,
  ExportsRejectsRequestSchema,
  ExportsWhitelistRequestSchema,
} from '../components'

export const exportsHandler = new Hono()
  .post('/exports/info', sValidator('json', ExportsInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/list', sValidator('json', ExportsListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/rejects', sValidator('json', ExportsRejectsRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/whitelist', sValidator('json', ExportsWhitelistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/allowlist', sValidator('json', ExportsAllowlistRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/exports/activity', sValidator('json', ExportsActivityRequestSchema), (c) => { throw new Error('Not implemented') })
