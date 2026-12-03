import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  DeniedActionEnumSchema,
  FlowChallengeResponseRequestSchema,
  FlowDesignationEnumSchema,
  FlowRequestSchema,
  FlowStageBindingRequestSchema,
  InvalidResponseActionEnumSchema,
  PatchedFlowRequestSchema,
  PatchedFlowStageBindingRequestSchema,
  PolicyEngineModeSchema,
} from '../components'

export const flowsHandler = new Hono()
  .get(
    '/flows/bindings/',
    tbValidator(
      'query',
      Type.Object({
        evaluate_on_plan: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        fsb_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        invalid_response_action: Type.Optional(InvalidResponseActionEnumSchema),
        order: Type.Optional(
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
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        pbm_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        policies: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        policy_engine_mode: Type.Optional(PolicyEngineModeSchema),
        re_evaluate_policies: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search: Type.Optional(Type.String()),
        stage: Type.Optional(Type.String({ format: 'uuid' })),
        target: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/bindings/', tbValidator('json', FlowStageBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/bindings/:fsb_uuid/',
    tbValidator('param', Type.Object({ fsb_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/bindings/:fsb_uuid/',
    tbValidator('param', Type.Object({ fsb_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/bindings/:fsb_uuid/',
    tbValidator('param', Type.Object({ fsb_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/bindings/:fsb_uuid/',
    tbValidator('param', Type.Object({ fsb_uuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', PatchedFlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/used_by/',
    tbValidator('param', Type.Object({ fsb_uuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/executor/:flow_slug/',
    tbValidator('param', Type.Object({ flow_slug: Type.String() })),
    tbValidator('query', Type.Object({ query: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/executor/:flow_slug/',
    tbValidator('param', Type.Object({ flow_slug: Type.String() })),
    tbValidator('query', Type.Object({ query: Type.String() })),
    tbValidator('json', FlowChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/inspector/:flow_slug/',
    tbValidator('param', Type.Object({ flow_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/',
    tbValidator(
      'query',
      Type.Object({
        denied_action: Type.Optional(DeniedActionEnumSchema),
        designation: Type.Optional(FlowDesignationEnumSchema),
        flow_uuid: Type.Optional(Type.String({ format: 'uuid' })),
        name: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page: Type.Optional(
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
        page_size: Type.Optional(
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
        search: Type.Optional(Type.String()),
        slug: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/', tbValidator('json', FlowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/instances/:slug/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/instances/:slug/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    tbValidator('json', FlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/instances/:slug/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/instances/:slug/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    tbValidator('json', PatchedFlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/diagram/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/execute/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/export/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/used_by/',
    tbValidator(
      'param',
      Type.Object({ slug: Type.String({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/cache_clear/', (c) => { throw new Error('Not implemented') })
  .get('/flows/instances/cache_info/', (c) => { throw new Error('Not implemented') })
