import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/model', (c) => { throw new Error('Not implemented') })
  .post('/ai/model', tbValidator('json', CreateModelRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/ai/deployment/:id/scale',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', ScaleDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/deployment',
    tbValidator('query', Type.Object({ visibility: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ai/deployment', tbValidator('json', CreateDeploymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ai/api-key/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/api-key/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ai/api-key/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateAiApiKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai/api-key/:id/rotate',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/deployment/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/deployment/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ai/deployment/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdateDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/instance-type', (c) => { throw new Error('Not implemented') })
  .get(
    '/ai/model/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai/model/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/api-key/:id/reveal',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ai/api-key', (c) => { throw new Error('Not implemented') })
  .post('/ai/api-key', tbValidator('json', CreateAiApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/ai/quota', (c) => { throw new Error('Not implemented') })
  .get(
    '/ai/deployment/:id/api-key',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai/deployment/:id/logs',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        stream: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
