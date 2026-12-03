import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apisHandler = new Hono()
  .get('/apis/authentication.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authentication.k8s.io/v1/selfsubjectreviews',
    sValidator(
      'query',
      type({
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'pretty?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authentication.k8s.io/v1/tokenreviews',
    sValidator(
      'query',
      type({
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'pretty?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
