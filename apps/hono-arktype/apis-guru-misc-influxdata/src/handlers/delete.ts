import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeletePredicateRequestSchema } from '../components'

export const deleteHandler = new Hono().post(
  '/delete',
  sValidator(
    'query',
    type({
      'org?': type('string').describe('Only points from this organization are deleted.'),
      'bucket?': type('string').describe('Only points from this bucket are deleted.'),
      'orgID?': 'string',
      'bucketID?': type('string').describe('Only points from this bucket ID are deleted.'),
    }),
  ),
  sValidator('header', type({ 'zap-trace-span?': 'string' })),
  sValidator('json', DeletePredicateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
