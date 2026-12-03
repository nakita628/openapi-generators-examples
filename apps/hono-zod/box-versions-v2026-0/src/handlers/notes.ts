import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotesConvertRequestBodySchema } from '../components'

export const notesHandler = new Hono().post(
  '/notes/convert',
  sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
  sValidator('json', NotesConvertRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
