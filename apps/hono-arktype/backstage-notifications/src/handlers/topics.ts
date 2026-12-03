import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotificationSeveritySchema } from '../components'

export const topicsHandler = new Hono().get(
  '/topics',
  sValidator(
    'query',
    type({
      'search?': 'string',
      'read?': "'true' | 'false'",
      'saved?': "'true' | 'false'",
      'createdAfter?': 'string',
      'minimumSeverity?': NotificationSeveritySchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
