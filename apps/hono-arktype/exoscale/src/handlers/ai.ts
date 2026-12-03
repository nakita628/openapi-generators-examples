import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateModelRequestSchema,
  UpdateDeploymentRequestSchema,
  UpdateAiApiKeyRequestSchema,
  ScaleDeploymentRequestSchema,
  CreateAiApiKeyRequestSchema,
  CreateDeploymentRequestSchema,
} from '../components'

export const aiHandler = new Hono()
  .get(
    '/ai/help/inference-engine-parameters',
    sValidator('query', type({ 'version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/model', (c) => { throw new Error('Not implemented') })
  .post('/ai/model', sValidator('json', CreateModelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/ai/deployment/:id/scale',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ScaleDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/deployment', sValidator('query', type({ 'visibility?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/ai/deployment', sValidator('json', CreateDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ai/api-key/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/ai/api-key/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ai/api-key/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdateAiApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ai/api-key/:id/rotate', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/ai/deployment/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/ai/deployment/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ai/deployment/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', UpdateDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/instance-type', (c) => { throw new Error('Not implemented') })
  .get('/ai/model/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/ai/model/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/ai/api-key/:id/reveal', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/ai/api-key', (c) => { throw new Error('Not implemented') })
  .post('/ai/api-key', sValidator('json', CreateAiApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ai/quota', (c) => { throw new Error('Not implemented') })
  .get('/ai/deployment/:id/api-key', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ai/deployment/:id/logs',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'stream?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tail?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
