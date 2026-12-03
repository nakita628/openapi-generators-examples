import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          evaluate_on_plan: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          fsb_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          invalid_response_action: v.pipe(
            InvalidResponseActionEnumSchema,
            v.description(
              'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
            ),
          ),
          order: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policies: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          re_evaluate_policies: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
          stage: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          target: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/bindings/', sValidator('json', FlowStageBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', FlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/bindings/:fsb_uuid/',
    sValidator(
      'param',
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', PatchedFlowStageBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/bindings/:fsb_uuid/used_by/',
    sValidator(
      'param',
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/executor/:flow_slug/',
    sValidator('param', v.object({ flow_slug: v.string() })),
    sValidator('query', v.object({ query: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/flows/executor/:flow_slug/',
    sValidator('param', v.object({ flow_slug: v.string() })),
    sValidator('query', v.object({ query: v.string() })),
    sValidator('json', FlowChallengeResponseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/inspector/:flow_slug/',
    sValidator('param', v.object({ flow_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/',
    sValidator(
      'query',
      v.partial(
        v.object({
          denied_action: v.pipe(
            DeniedActionEnumSchema,
            v.description('Configure what should happen when a flow denies access to a user.\n\n'),
          ),
          designation: v.pipe(
            FlowDesignationEnumSchema,
            v.description(
              'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
            ),
          ),
          flow_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          slug: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/', sValidator('json', FlowRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    sValidator('json', FlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/flows/instances/:slug/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    sValidator('json', PatchedFlowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/diagram/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/execute/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/export/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/flows/instances/:slug/used_by/',
    sValidator(
      'param',
      v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/flows/instances/cache_clear/', (c) => { throw new Error('Not implemented') })
  .get('/flows/instances/cache_info/', (c) => { throw new Error('Not implemented') })
