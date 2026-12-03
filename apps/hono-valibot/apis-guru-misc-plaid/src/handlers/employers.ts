import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { EmployersSearchRequestSchema } from '../components'

export const employersHandler = new Hono().post(
  '/employers/search',
  sValidator('json', EmployersSearchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
