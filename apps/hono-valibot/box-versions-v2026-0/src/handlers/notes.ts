import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NotesConvertRequestBodySchema } from '../components'

export const notesHandler = new Hono().post(
  '/notes/convert',
  sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
  sValidator('json', NotesConvertRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
