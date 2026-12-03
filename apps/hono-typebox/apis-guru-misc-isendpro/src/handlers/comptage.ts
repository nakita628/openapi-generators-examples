import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ComptageRequestSchema } from '../components'

export const comptageHandler = new Hono().post(
  '/comptage',
  tbValidator('json', ComptageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
