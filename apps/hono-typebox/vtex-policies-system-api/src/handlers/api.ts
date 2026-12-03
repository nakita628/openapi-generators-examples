import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EvaluatePolicyRequestSchema, PolicySaveRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/policy-engine/evaluate',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', EvaluatePolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/policy-engine/policies/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.Optional(Type.String({ default: 'pa_test_001' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/policy-engine/policies/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.Optional(Type.String({ default: 'pa_test_001' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', PolicySaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/policy-engine/policies/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.Optional(Type.String({ default: 'pa_test_001' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', PolicySaveRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/policy-engine/policies/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.Optional(Type.String({ default: 'pa_test_001' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
