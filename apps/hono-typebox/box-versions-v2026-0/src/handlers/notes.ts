import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NotesConvertRequestBodySchema } from '../components'

export const notesHandler = new Hono().post(
  '/notes/convert',
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
  tbValidator('json', NotesConvertRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
