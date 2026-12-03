import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsHandler = new Hono()
  .get(
    '/apps',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'userId?': 'string',
        'isOwner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps',
    sValidator(
      'query',
      type({
        developerId: 'string',
        name: 'string',
        'type?': 'string',
        'model?': 'string',
        'customData?': 'string',
        'attributes?': 'string',
        'restrict?': 'string',
        'allow?': 'string',
        'access?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/bySafeName/:safeName',
    sValidator('param', type({ safeName: 'string' })),
    sValidator(
      'query',
      type({
        'userId?': 'string',
        'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/textSearch',
    sValidator(
      'query',
      type({
        'query?': 'string',
        text: 'string',
        fields: 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'userId?': 'string',
        'isOwned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/versions',
    sValidator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'developerId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
      'query',
      type({
        'userId?': 'string',
        'trackViews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ developerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/live',
    sValidator('param', type({ appId: 'string' })),
    sValidator('query', type({ developerId: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/publish',
    sValidator('param', type({ appId: 'string' })),
    sValidator(
      'query',
      type({
        developerId: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'autoApprove?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/:appId/versions/:version',
    sValidator(
      'param',
      type({
        appId: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'developerId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version',
    sValidator('param', type({ appId: 'string', version: 'string' })),
    sValidator(
      'query',
      type({
        developerId: 'string',
        'name?': 'string',
        'type?': 'string',
        'model?': 'string',
        'customData?': 'string',
        'attributes?': 'string',
        'restrict?': 'string',
        'allow?': 'string',
        'access?': 'string',
        'approvalRequired?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/:appId/versions/:version',
    sValidator('param', type({ appId: 'string', version: 'string' })),
    sValidator('query', type({ developerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apps/:appId/versions/:version',
    sValidator('param', type({ appId: 'string', version: 'string' })),
    sValidator(
      'query',
      type({
        developerId: 'string',
        'name?': 'string',
        'type?': 'string',
        'model?': 'string',
        'customData?': 'string',
        'attributes?': 'string',
        'restrict?': 'string',
        'allow?': 'string',
        'access?': 'string',
        'approvalRequired?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/:appId/versions/:version/status',
    sValidator(
      'param',
      type({
        appId: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'developerId?': 'string',
        'status?': "'inReview' | 'approved' | 'suspended' | 'rejected'",
        'modifiedBy?': "'developer' | 'administrator'",
        'reason?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
