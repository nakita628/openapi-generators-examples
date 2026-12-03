import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/model', (c) => { throw new Error('Not implemented') })
  .post('/ai/model', sValidator('json', CreateModelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/ai/deployment/:id/scale',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ScaleDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/deployment',
    sValidator('query', z.object({ visibility: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ai/deployment', sValidator('json', CreateDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ai/api-key/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/ai/api-key/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ai/api-key/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateAiApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ai/api-key/:id/rotate', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/ai/deployment/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/ai/deployment/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/ai/deployment/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UpdateDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/instance-type', (c) => { throw new Error('Not implemented') })
  .get('/ai/model/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/ai/model/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/ai/api-key/:id/reveal', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/ai/api-key', (c) => { throw new Error('Not implemented') })
  .post('/ai/api-key', sValidator('json', CreateAiApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ai/quota', (c) => { throw new Error('Not implemented') })
  .get('/ai/deployment/:id/api-key', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/ai/deployment/:id/logs',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        stream: z.stringbool().exactOptional(),
        tail: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
