import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateServiceAccountBodySchema,
  CreateServiceAccountTokenBodySchema,
  PostInstancesRequestSchema,
  PostInstanceRequestSchema,
  PostInstancePluginsRequestSchema,
  PostInstancePluginRequestSchema,
} from '../components'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    sValidator(
      'query',
      type({
        'cluster?': 'string',
        'clusterIdIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'direction?': "'asc' | 'desc'",
        'hosted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'id?': 'string',
        'idIn?': 'string',
        'idMin?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'includeLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includePromCurrentActiveSeries?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'labels?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'nameIn?': 'string',
        'orderBy?':
          "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
        'orgId?': 'string',
        'orgIdIn?': 'string',
        'orgSlug?': 'string',
        'orgSlugIn?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'plan?': 'string',
        'planIn?': 'string',
        'planNot?': 'string',
        'region?': 'string',
        'regionIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'slug?': 'string',
        'slugIn?': 'string',
        'status?': 'string',
        'updatedOrCreatedAtMin?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': 'string',
        'version?': 'string',
        'versionIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'versionNot?': 'string',
        'versionNotIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances',
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostInstancesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string' })),
    sValidator(
      'query',
      type({
        'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostInstanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId',
    sValidator('param', type({ instanceId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins',
    sValidator('param', type({ instanceId: 'string' })),
    sValidator(
      'query',
      type({
        'direction?': "'asc' | 'desc'",
        'orderBy?': "'instanceId' | 'pluginId' | 'pluginSlug' | 'pluginName'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins',
    sValidator('param', type({ instanceId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostInstancePluginsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', type({ instanceId: 'string', pluginSlugOrId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', type({ instanceId: 'string', pluginSlugOrId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostInstancePluginRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    sValidator('param', type({ instanceId: 'string', pluginSlugOrId: 'string' })),
    sValidator(
      'query',
      type({
        'noRestart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-request-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/readiness',
    sValidator('param', type({ instanceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/connections',
    sValidator(
      'param',
      type({ instanceId: type('string').describe('id or slug of the instance') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    sValidator(
      'param',
      type({ instanceId: type('string').describe('id or slug of the instance') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    sValidator('json', CreateServiceAccountBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    sValidator(
      'param',
      type({ instanceId: type('string').describe('id or slug of the instance') }),
    ),
    sValidator(
      'query',
      type({
        'perpage?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('number of service accounts per page'),
        'page?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('page number to return'),
        'query?': type('string').describe('filter by service account name or login'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    sValidator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    sValidator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    sValidator('json', CreateServiceAccountTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    sValidator(
      'param',
      type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
        tokenId: type('string').describe('id of the service account token'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instances/:instanceId/users',
    sValidator(
      'param',
      type({ instanceId: type('string').describe('id or slug of the instance') }),
    ),
    sValidator(
      'query',
      type({
        'active?': type('string').describe(
          'only return users seen in the last month, ignored when activeSince is set',
        ),
        'activeSince?': type('string').describe('only return users seen since this timestamp'),
        'includeInternal?': type('string').describe('include Grafana Labs internal users'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
