import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateEditRequestSchema } from '../components'

export const editsHandler = new Hono().post(
  '/edits',
  tbValidator('json', CreateEditRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
