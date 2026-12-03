import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apisHandler = new Hono()
  .get('/apis/authentication.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authentication.k8s.io/v1/selfsubjectreviews',
    sValidator(
      'query',
      v.partial(
        v.object({
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          pretty: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authentication.k8s.io/v1/tokenreviews',
    sValidator(
      'query',
      v.partial(
        v.object({
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          pretty: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
