import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotesConvertRequestBodySchema } from '../components'

export const notesHandler = new Hono().post(
  '/notes/convert',
  sValidator('header', type({ 'box-version': "'2026.0'" })),
  sValidator('json', NotesConvertRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
