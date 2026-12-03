import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  LifecycleIterationRequestSchema,
  LifecycleRuleRequestSchema,
  OffboardingActionEnumSchema,
  OffboardingStatusEnumSchema,
  PatchedLifecycleRuleRequestSchema,
  PatchedUserExpirationRuleRequestSchema,
  ReviewRequestSchema,
  UserExpirationRuleRequestSchema,
  UserOffboardingRequestSchema,
} from '../components'

export const lifecycleHandler = new Hono()
  .post('/lifecycle/iterations/', sValidator('json', LifecycleIterationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lifecycle/iterations/latest/:content_type/:object_id/',
    sValidator(
      'param',
      z.object({
        content_type: z.string().regex(/^[^\/]+$/),
        object_id: z.string().regex(/^[^\/]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ordering: z.string().exactOptional(),
        search: z.string().exactOptional(),
        user_is_reviewer: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/iterations/open/',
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
        search: z.string().exactOptional(),
        user_is_reviewer: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lifecycle/reviews/', sValidator('json', ReviewRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lifecycle/rules/',
    sValidator(
      'query',
      z.object({
        content_type__model: z.string().exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lifecycle/rules/', sValidator('json', LifecycleRuleRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/lifecycle/rules/:id/', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/lifecycle/rules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', LifecycleRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/lifecycle/rules/:id/', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/lifecycle/rules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', PatchedLifecycleRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/',
    sValidator(
      'query',
      z.object({
        action: OffboardingActionEnumSchema.exactOptional(),
        enabled: z.stringbool().exactOptional(),
        group: z.uuid().exactOptional(),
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
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/user_expiration_rules/',
    sValidator('json', UserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lifecycle/user_expiration_rules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', PatchedUserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/preview/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/user_expiration_rules/:id/preview/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', UserExpirationRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/used_by/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_offboarding/',
    sValidator(
      'query',
      z.object({
        action: OffboardingActionEnumSchema.exactOptional(),
        generated: z.stringbool().exactOptional(),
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
        rule__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        status: OffboardingStatusEnumSchema.exactOptional(),
        user__uuid: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/lifecycle/user_offboarding/', sValidator('json', UserOffboardingRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/lifecycle/user_offboarding/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lifecycle/user_offboarding/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
