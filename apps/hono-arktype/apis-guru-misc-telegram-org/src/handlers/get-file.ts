import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getFileHandler = new Hono().post(
  '/getFile',
  sValidator(
    'json',
    type({ file_id: type('string').describe('File identifier to get info about') }),
  ),
  sValidator(
    'form',
    type({ file_id: type('string').describe('File identifier to get info about') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
