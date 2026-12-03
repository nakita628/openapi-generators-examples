import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createDiffHtmlHandler = new Hono()
  .get(
    '/createDiffHTML',
    sValidator('query', type({ 'padID?': 'string', 'startRev?': 'string', 'endRev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createDiffHTML',
    sValidator('query', type({ 'padID?': 'string', 'startRev?': 'string', 'endRev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
