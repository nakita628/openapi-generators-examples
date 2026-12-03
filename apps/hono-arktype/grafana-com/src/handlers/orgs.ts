import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  PostOrgMembersRequestSchema,
  PostOrgMemberRequestSchema,
  UpdateOrgSettingsRequestSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    sValidator('param', type({ orgSlugOrId: 'string' })),
    sValidator(
      'query',
      type({
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'csv'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    sValidator('param', type({ orgSlugOrId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    sValidator('param', type({ orgSlug: 'string' })),
    sValidator(
      'query',
      type({
        'cluster?': 'string',
        'direction?': "'asc' | 'desc'",
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'idIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'name?': 'string',
        'nameIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderBy?':
          "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
        'plan?':
          "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
        'planIn?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
          ).array(),
        ),
        'planNot?': 'string',
        'slug?': 'string',
        'slugIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'url?': 'string',
        'urlIn?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orgs/:slugOrId', sValidator('param', type({ slugOrId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:slugOrId/check-visibility',
    sValidator('param', type({ slugOrId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    sValidator('param', type({ slugOrId: 'string' })),
    sValidator(
      'query',
      type({
        'billing?': 'string',
        'direction?': 'string',
        'orderBy?': 'string',
        'privacy?': 'string',
        'privacyIn?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    sValidator('param', type({ slugOrId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostOrgMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', type({ slugOrId: 'string', usernameOrId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', type({ slugOrId: 'string', usernameOrId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', PostOrgMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', type({ slugOrId: 'string', usernameOrId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orgs/:slugOrId/settings', sValidator('param', type({ slugOrId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/orgs/:slugOrId/settings',
    sValidator('param', type({ slugOrId: 'string' })),
    sValidator('header', type({ 'x-request-id': 'string' })),
    sValidator('json', UpdateOrgSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
