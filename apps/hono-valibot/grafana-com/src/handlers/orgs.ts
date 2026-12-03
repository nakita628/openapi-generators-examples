import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PostOrgMembersRequestSchema,
  PostOrgMemberRequestSchema,
  UpdateOrgSettingsRequestSchema,
} from '../components'

export const orgsHandler = new Hono()
  .get(
    '/orgs/:orgSlugOrId/billed-usage',
    sValidator('param', v.object({ orgSlugOrId: v.string() })),
    sValidator(
      'query',
      v.object({
        month: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.optional(v.literal('csv')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlugOrId/billed-usage-history',
    sValidator('param', v.object({ orgSlugOrId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:orgSlug/instances',
    sValidator('param', v.object({ orgSlug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cluster: v.string(),
          direction: v.picklist(['asc', 'desc']),
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          idIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          name: v.string(),
          nameIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          orderBy: v.picklist([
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
          ]),
          plan: v.picklist([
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
          planIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          planNot: v.string(),
          slug: v.string(),
          slugIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          url: v.string(),
          urlIn: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/orgs/:slugOrId', sValidator('param', v.object({ slugOrId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/orgs/:slugOrId/check-visibility',
    sValidator('param', v.object({ slugOrId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members',
    sValidator('param', v.object({ slugOrId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          billing: v.string(),
          direction: v.string(),
          orderBy: v.string(),
          privacy: v.string(),
          privacyIn: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members',
    sValidator('param', v.object({ slugOrId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    sValidator('json', PostOrgMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', v.object({ slugOrId: v.string(), usernameOrId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', v.object({ slugOrId: v.string(), usernameOrId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    sValidator('json', PostOrgMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:slugOrId/members/:usernameOrId',
    sValidator('param', v.object({ slugOrId: v.string(), usernameOrId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:slugOrId/settings',
    sValidator('param', v.object({ slugOrId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:slugOrId/settings',
    sValidator('param', v.object({ slugOrId: v.string() })),
    sValidator('header', v.object({ 'x-request-id': v.string() })),
    sValidator('json', UpdateOrgSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
