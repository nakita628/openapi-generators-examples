import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apisHandler = new Hono()
  .get('/apis/authorization.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    sValidator('param', v.object({ namespace: v.string() })),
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
    '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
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
    '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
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
    '/apis/authorization.k8s.io/v1/subjectaccessreviews',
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
