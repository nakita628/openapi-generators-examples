import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { EmployersSearchRequestSchema } from '../components'

export const employersHandler = new Hono().post(
  '/employers/search',
  tbValidator('json', EmployersSearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
