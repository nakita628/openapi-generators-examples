import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apisHandler = new Hono()
  .get('/apis/authorization.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
    sValidator(
      'query',
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
    sValidator(
      'query',
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/subjectaccessreviews',
    sValidator(
      'query',
      z.object({
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        pretty: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
