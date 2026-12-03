import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesSharedPublicUrlHandler = new Hono().post(
  '/files.sharedPublicURL',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('form', type({ 'file?': type('string').describe('File to share') })),
  (c) => { throw new Error('Not implemented') },
)
