import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ functionName: 'string' })),
    sValidator('json', ScaleServiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/function/:functionName',
    sValidator('param', type({ functionName: 'string' })),
    sValidator('query', type({ 'namespace?': 'string' })),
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
      type({
        name: 'string',
        'namespace?': 'string',
        'instance?': 'string',
        'tail?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/namespaces', (c) => { throw new Error('Not implemented') })
