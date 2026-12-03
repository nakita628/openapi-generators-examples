import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { FileToUploadDtoSchema } from '../components'

export const filesHandler = new Hono().post(
  '/files',
  sValidator('form', Schema.toStandardSchemaV1(FileToUploadDtoSchema)),
  (c) => { throw new Error('Not implemented') },
)
