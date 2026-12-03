import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        evaluate_on_plan: z.stringbool().exactOptional(),
        fsb_uuid: z.uuid().exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
        }).exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policies: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        re_evaluate_policies: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        stage: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/bindings/', sValidator('json', FlowStageBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', z.object({ fsb_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', z.object({ fsb_uuid: z.uuid() })),
    sValidator('json', FlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', z.object({ fsb_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/bindings/:fsb_uuid/',
    sValidator('param', z.object({ fsb_uuid: z.uuid() })),
    sValidator('json', PatchedFlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/used_by/',
    sValidator('param', z.object({ fsb_uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/executor/:flow_slug/',
    sValidator('param', z.object({ flow_slug: z.string() })),
    sValidator('query', z.object({ query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/executor/:flow_slug/',
    sValidator('param', z.object({ flow_slug: z.string() })),
    sValidator('query', z.object({ query: z.string() })),
    sValidator('json', FlowChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/inspector/:flow_slug/',
    sValidator('param', z.object({ flow_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/',
    sValidator(
      'query',
      z.object({
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.\n\n',
        }).exactOptional(),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
        }).exactOptional(),
        flow_uuid: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/', sValidator('json', FlowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    sValidator('json', FlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    sValidator('json', PatchedFlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/diagram/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/execute/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/export/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/used_by/',
    sValidator(
      'param',
      z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/cache_clear/', (c) => { throw new Error('Not implemented') })
  .get('/flows/instances/cache_info/', (c) => { throw new Error('Not implemented') })
