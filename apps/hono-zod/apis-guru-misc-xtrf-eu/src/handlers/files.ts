import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { FileToUploadDtoSchema } from '../components'

export const filesHandler = new Hono().post(
  '/files',
  sValidator('form', FileToUploadDtoSchema),
  (c) => { throw new Error('Not implemented') },
)
