import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/system/alert', tbValidator('json', PrometheusAlertSchema), (c) => { throw new Error('Not implemented') })
  .get('/system/functions', (c) => { throw new Error('Not implemented') })
  .put('/system/functions', tbValidator('json', FunctionDeploymentSchema), (c) => { throw new Error('Not implemented') })
  .post('/system/functions', tbValidator('json', FunctionDeploymentSchema), (c) => { throw new Error('Not implemented') })
  .delete('/system/functions', tbValidator('json', DeleteFunctionRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/system/scale-function/:functionName',
    tbValidator('param', Type.Object({ functionName: Type.String() })),
    tbValidator('json', ScaleServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/function/:functionName',
    tbValidator('param', Type.Object({ functionName: Type.String() })),
    tbValidator('query', Type.Object({ namespace: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/secrets', (c) => { throw new Error('Not implemented') })
  .put('/system/secrets', tbValidator('json', SecretSchema), (c) => { throw new Error('Not implemented') })
  .post('/system/secrets', tbValidator('json', SecretSchema), (c) => { throw new Error('Not implemented') })
  .delete('/system/secrets', tbValidator('json', SecretDescriptionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/system/logs',
    tbValidator(
      'query',
      Type.Object({
        name: Type.String(),
        namespace: Type.Optional(Type.String()),
        instance: Type.Optional(Type.String()),
        tail: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        follow: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        since: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/namespaces', (c) => { throw new Error('Not implemented') })
