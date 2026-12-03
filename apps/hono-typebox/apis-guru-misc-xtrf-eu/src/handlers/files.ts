import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { FileToUploadDtoSchema } from '../components'

export const filesHandler = new Hono().post(
  '/files',
  tbValidator('form', FileToUploadDtoSchema),
  (c) => { throw new Error('Not implemented') },
)
