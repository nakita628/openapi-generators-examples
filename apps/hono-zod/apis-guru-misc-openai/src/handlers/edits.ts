import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateEditRequestSchema } from '../components'

export const editsHandler = new Hono().post(
  '/edits',
  sValidator('json', CreateEditRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
