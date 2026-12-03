import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AgentGrantRequestCreateRequestSchema,
  GrantRequestCreateRequestSchema,
  PatchedGrantRequestFulfillRequestSchema,
  PatchedRequestRuleBindingRequestSchema,
  PatchedRequestRuleChildBindingRequestSchema,
  PatchedRequestRuleRequestSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleRequestSchema,
  RequestStatusSchema,
} from '../components'

export const requestsHandler = new Hono()
  .get(
    '/requests/grant-requests/',
    sValidator(
      'query',
      z.object({
        agent_owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_by: z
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
        search: z.string().exactOptional(),
        status: RequestStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/requests/grant-requests/', sValidator('json', GrantRequestCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/requests/grant-requests/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/grant-requests/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/grant-requests/:uuid/fulfill/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedGrantRequestFulfillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/grant-requests/:uuid/revoke/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/grant-requests/agent/',
    sValidator('json', AgentGrantRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/grant-requests/pending_review/',
    sValidator(
      'query',
      z.object({
        agent_owner: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_by: z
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
        search: z.string().exactOptional(),
        status: RequestStatusSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-bindings/',
    sValidator(
      'query',
      z.object({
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
        rule: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/requests/rule-bindings/', sValidator('json', RequestRuleBindingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', RequestRuleBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/rule-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedRequestRuleBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-bindings/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/',
    sValidator(
      'query',
      z.object({
        binding: z.uuid().exactOptional(),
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
        target: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/rule-child-bindings/',
    sValidator('json', RequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', RequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/rule-child-bindings/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedRequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rules/',
    sValidator(
      'query',
      z.object({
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
        pbm_uuid: z.uuid().exactOptional(),
        request_flow__slug: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/requests/rules/', sValidator('json', RequestRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/requests/rules/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/requests/rules/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', RequestRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/requests/rules/:uuid/', sValidator('param', z.object({ uuid: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/requests/rules/:uuid/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    sValidator('json', PatchedRequestRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rules/:uuid/used_by/',
    sValidator('param', z.object({ uuid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
