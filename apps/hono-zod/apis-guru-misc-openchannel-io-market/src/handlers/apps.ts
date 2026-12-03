import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appsHandler = new Hono()
  .get(
    '/apps',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
        isOwner: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    sValidator(
      'query',
      z.object({
        developerId: z.string(),
        name: z.string(),
        type: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
        attributes: z.string().exactOptional(),
        restrict: z.string().exactOptional(),
        allow: z.string().exactOptional(),
        access: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/bySafeName/:safeName',
    sValidator('param', z.object({ safeName: z.string() })),
    sValidator(
      'query',
      z.object({ userId: z.string().exactOptional(), trackViews: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/textSearch',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        text: z.string(),
        fields: z.string(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
        isOwned: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/versions',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        developerId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({ userId: z.string().exactOptional(), trackViews: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ developerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/live',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator('query', z.object({ developerId: z.string(), version: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/publish',
    sValidator('param', z.object({ appId: z.string() })),
    sValidator(
      'query',
      z.object({
        developerId: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        autoApprove: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/versions/:version',
    sValidator(
      'param',
      z.object({
        appId: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('query', z.object({ developerId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version',
    sValidator('param', z.object({ appId: z.string(), version: z.string() })),
    sValidator(
      'query',
      z.object({
        developerId: z.string(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
        attributes: z.string().exactOptional(),
        restrict: z.string().exactOptional(),
        allow: z.string().exactOptional(),
        access: z.string().exactOptional(),
        approvalRequired: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/versions/:version',
    sValidator('param', z.object({ appId: z.string(), version: z.string() })),
    sValidator('query', z.object({ developerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:appId/versions/:version',
    sValidator('param', z.object({ appId: z.string(), version: z.string() })),
    sValidator(
      'query',
      z.object({
        developerId: z.string(),
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
        attributes: z.string().exactOptional(),
        restrict: z.string().exactOptional(),
        allow: z.string().exactOptional(),
        access: z.string().exactOptional(),
        approvalRequired: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version/status',
    sValidator(
      'param',
      z.object({
        appId: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        developerId: z.string().exactOptional(),
        status: z.enum(['inReview', 'approved', 'suspended', 'rejected']).exactOptional(),
        modifiedBy: z.enum(['developer', 'administrator']).default('administrator').exactOptional(),
        reason: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
