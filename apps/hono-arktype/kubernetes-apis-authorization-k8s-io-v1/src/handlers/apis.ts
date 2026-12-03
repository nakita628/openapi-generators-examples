import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apisHandler = new Hono()
  .get('/apis/authorization.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    sValidator('param', type({ namespace: 'string' })),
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
    '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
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
    '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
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
    '/apis/authorization.k8s.io/v1/subjectaccessreviews',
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
