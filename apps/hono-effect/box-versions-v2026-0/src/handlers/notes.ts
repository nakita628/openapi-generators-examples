import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NotesConvertRequestBodySchema } from '../components'

export const notesHandler = new Hono().post(
  '/notes/convert',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'box-version': Schema.Literal('2026.0') })),
  ),
  sValidator('json', Schema.toStandardSchemaV1(NotesConvertRequestBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
