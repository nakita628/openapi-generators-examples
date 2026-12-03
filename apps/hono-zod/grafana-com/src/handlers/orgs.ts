import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PostOrgMembersRequestSchema,
  PostOrgMemberRequestSchema,
  UpdateOrgSettingsRequestSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    sValidator('param', z.object({ orgSlugOrId: z.string() })),
    sValidator(
      'query',
      z.object({
        month: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.literal('csv').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    sValidator('param', z.object({ orgSlugOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    sValidator('param', z.object({ orgSlug: z.string() })),
    sValidator(
      'query',
      z.object({
        cluster: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        idIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        nameIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orderBy: z
          .enum([
            'id',
            'name',
            'version',
            'createdAt',
            'runningVersion',
            'billingActiveUsers',
            'billingGrafanaActiveUsers',
            'billingOnCallActiveUsers',
            'currentActiveUsers',
            'currentActiveAdminUsers',
            'currentActiveEditorUsers',
            'currentActiveViewerUsers',
          ])
          .exactOptional(),
        plan: z
          .enum([
            'free',
            'free-trial',
            'gcloud',
            'enterprise',
            'advanced',
            'payg',
            'fedramp',
            'trial',
            'logsdemo',
            'starter',
            'starter-prom',
            'basic',
            'basic-prom',
            'bundled',
            'fog',
          ])
          .exactOptional(),
        planIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'free',
                'free-trial',
                'gcloud',
                'enterprise',
                'advanced',
                'payg',
                'fedramp',
                'trial',
                'logsdemo',
                'starter',
                'starter-prom',
                'basic',
                'basic-prom',
                'bundled',
                'fog',
              ]),
            ),
          )
          .exactOptional(),
        planNot: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        url: z.string().exactOptional(),
        urlIn: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orgs/:slugOrId', sValidator('param', z.object({ slugOrId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:slugOrId/check-visibility',
    sValidator('param', z.object({ slugOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    sValidator('param', z.object({ slugOrId: z.string() })),
    sValidator(
      'query',
      z.object({
        billing: z.string().exactOptional(),
        direction: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        privacyIn: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    sValidator('param', z.object({ slugOrId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostOrgMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', z.object({ slugOrId: z.string(), usernameOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', z.object({ slugOrId: z.string(), usernameOrId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', PostOrgMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', z.object({ slugOrId: z.string(), usernameOrId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/settings',
    sValidator('param', z.object({ slugOrId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/settings',
    sValidator('param', z.object({ slugOrId: z.string() })),
    sValidator('header', z.object({ 'x-request-id': z.string() })),
    sValidator('json', UpdateOrgSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
