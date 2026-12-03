import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PrometheusAlertSchema,
  FunctionDeploymentSchema,
  DeleteFunctionRequestSchema,
  ScaleServiceRequestSchema,
  SecretDescriptionSchema,
  SecretSchema,
} from '../components'

export const systemHandler = new Hono()
  .get('/system/info', (c) => { throw new Error('Not implemented') })
  .post('/system/alert', sValidator('json', PrometheusAlertSchema), (c) => { throw new Error('Not implemented') })
  .get('/system/functions', (c) => { throw new Error('Not implemented') })
  .put('/system/functions', sValidator('json', FunctionDeploymentSchema), (c) => { throw new Error('Not implemented') })
  .post('/system/functions', sValidator('json', FunctionDeploymentSchema), (c) => { throw new Error('Not implemented') })
  .delete('/system/functions', sValidator('json', DeleteFunctionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/system/scale-function/:functionName',
    sValidator('param', z.object({ functionName: z.string() })),
    sValidator('json', ScaleServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/function/:functionName',
    sValidator('param', z.object({ functionName: z.string() })),
    sValidator('query', z.object({ namespace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/secrets', (c) => { throw new Error('Not implemented') })
  .put('/system/secrets', sValidator('json', SecretSchema), (c) => { throw new Error('Not implemented') })
  .post('/system/secrets', sValidator('json', SecretSchema), (c) => { throw new Error('Not implemented') })
  .delete('/system/secrets', sValidator('json', SecretDescriptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/system/logs',
    sValidator(
      'query',
      z.object({
        name: z.string(),
        namespace: z.string().exactOptional(),
        instance: z.string().exactOptional(),
        tail: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        follow: z.stringbool().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/namespaces', (c) => { throw new Error('Not implemented') })
