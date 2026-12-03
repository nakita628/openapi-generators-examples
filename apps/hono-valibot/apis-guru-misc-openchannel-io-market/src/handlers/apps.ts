import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appsHandler = new Hono()
  .get(
    '/apps',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          userId: v.string(),
          isOwner: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    sValidator(
      'query',
      v.object({
        developerId: v.string(),
        name: v.string(),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/bySafeName/:safeName',
    sValidator('param', v.object({ safeName: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.string(),
          trackViews: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/textSearch',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        text: v.string(),
        fields: v.string(),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        userId: v.optional(v.string()),
        isOwned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/versions',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          developerId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          userId: v.string(),
          trackViews: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('query', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/live',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator('query', v.object({ developerId: v.string(), version: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/publish',
    sValidator('param', v.object({ appId: v.string() })),
    sValidator(
      'query',
      v.object({
        developerId: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        autoApprove: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/versions/:version',
    sValidator(
      'param',
      v.object({
        appId: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ developerId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version',
    sValidator('param', v.object({ appId: v.string(), version: v.string() })),
    sValidator(
      'query',
      v.object({
        developerId: v.string(),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
        approvalRequired: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/versions/:version',
    sValidator('param', v.object({ appId: v.string(), version: v.string() })),
    sValidator('query', v.object({ developerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:appId/versions/:version',
    sValidator('param', v.object({ appId: v.string(), version: v.string() })),
    sValidator(
      'query',
      v.object({
        developerId: v.string(),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
        attributes: v.optional(v.string()),
        restrict: v.optional(v.string()),
        allow: v.optional(v.string()),
        access: v.optional(v.string()),
        approvalRequired: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version/status',
    sValidator(
      'param',
      v.object({
        appId: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        developerId: v.optional(v.string()),
        status: v.optional(v.picklist(['inReview', 'approved', 'suspended', 'rejected'])),
        modifiedBy: v.optional(v.picklist(['developer', 'administrator']), 'administrator'),
        reason: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
