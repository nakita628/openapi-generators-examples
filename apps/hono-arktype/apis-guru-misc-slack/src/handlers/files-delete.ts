import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesDeleteHandler = new Hono().post(
  '/files.delete',
  sValidator('header', type({ 'token?': 'string' })),
  sValidator('form', type({ 'file?': type('string').describe('ID of file to delete.') })),
  (c) => { throw new Error('Not implemented') },
)
