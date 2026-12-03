import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const unsecuredSmeLoansHandler = new Hono()
  .get(
    '/unsecured-sme-loans',
    sValidator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/unsecured-sme-loans',
    sValidator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
