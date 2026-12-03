import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ActivitySchema,
  ActivityAndIdentitySchema,
  CustomOrPostActivitySchema,
  IdentitySchema,
  MemberSchema,
  MemberAndIdentitySchema,
  NoteSchema,
  OrganizationSchema,
  WebhookSubscriptionSchema,
} from '../components'

export const workspaceSlugHandler = new Hono()
  .get(
    '/:workspace_slug/activities',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        affiliation: z.enum(['member', 'teammate']).exactOptional(),
        member_tags: z.string().exactOptional(),
        orbit: z.string().exactOptional(),
        activity_type: z
          .enum([
            'discourse:topic:created',
            'discourse:post:liked',
            'discourse:user:created',
            'discourse:post:created',
            'slack:message:sent',
            'slack:thread:replied',
            'slack:channel:joined',
            'note:created',
            'post:created',
            'issues:opened',
            'discord:message:sent',
            'issue_comment:created',
            'discord:thread:replied',
            'custom:happened',
            'dev:comment',
            'discord:message:replied',
            'discord:server:joined',
            'insided:conversation:started',
            'fork:created',
            'insided:idea:replied',
            'insided:article:created',
            'discussions:discussion_created',
            'insided:question:replied',
            'discussions:comment',
            'discussions:reply',
            'insided:article:replied',
            'insided:question:asked',
            'insided:conversation:replied',
            'insided:idea:submitted',
            'reddit:comment',
            'reddit:post',
            'stackoverflow:answer',
            'linkedin:comment',
            'pull_requests:opened',
            'pull_requests:merged',
            'star:created',
            'stackoverflow:question',
            'tweet:sent',
            'twitter:followed',
            'youtube:comment',
          ])
          .exactOptional(),
        identity: z
          .enum([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ])
          .exactOptional(),
        'company[]': z.string().exactOptional(),
        'title[]': z.string().exactOptional(),
        'regions[]': z.string().exactOptional(),
        'countries[]': z.string().exactOptional(),
        'cities[]': z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        relative: z.string().exactOptional(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['occurred_at', 'member']).exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/activities',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator('json', ActivityAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activities/:id',
    sValidator('param', z.object({ workspace_slug: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activity_types',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        affiliation: z.enum(['member', 'teammate']).exactOptional(),
        member_tags: z.string().exactOptional(),
        orbit: z.string().exactOptional(),
        activity_type: z
          .enum([
            'discourse:topic:created',
            'discourse:post:liked',
            'discourse:user:created',
            'discourse:post:created',
            'slack:message:sent',
            'slack:thread:replied',
            'slack:channel:joined',
            'note:created',
            'post:created',
            'issues:opened',
            'discord:message:sent',
            'issue_comment:created',
            'discord:thread:replied',
            'custom:happened',
            'dev:comment',
            'discord:message:replied',
            'discord:server:joined',
            'insided:conversation:started',
            'fork:created',
            'insided:idea:replied',
            'insided:article:created',
            'discussions:discussion_created',
            'insided:question:replied',
            'discussions:comment',
            'discussions:reply',
            'insided:article:replied',
            'insided:question:asked',
            'insided:conversation:replied',
            'insided:idea:submitted',
            'reddit:comment',
            'reddit:post',
            'stackoverflow:answer',
            'linkedin:comment',
            'pull_requests:opened',
            'pull_requests:merged',
            'star:created',
            'stackoverflow:question',
            'tweet:sent',
            'twitter:followed',
            'youtube:comment',
          ])
          .exactOptional(),
        identity: z
          .enum([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ])
          .exactOptional(),
        'company[]': z.string().exactOptional(),
        'title[]': z.string().exactOptional(),
        'regions[]': z.string().exactOptional(),
        'countries[]': z.string().exactOptional(),
        'cities[]': z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        relative: z.string().exactOptional(),
        query: z.string().exactOptional(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        activities_count_min: z.string().exactOptional(),
        activities_count_max: z.string().exactOptional(),
        sort: z
          .enum([
            'activities_count',
            'company',
            'created_at',
            'first_activity',
            'github_followers',
            'id',
            'last_activity',
            'location',
            'love',
            'name',
            'orbit',
            'reach',
            'title',
            'twitter_followers',
            'updated_at',
          ])
          .exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator('json', MemberAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/find',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        source: z.string().exactOptional(),
        source_host: z.string().exactOptional(),
        uid: z.string().exactOptional(),
        username: z.string().exactOptional(),
        email: z.string().exactOptional(),
        github: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    sValidator('json', MemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['occurred_at', 'member']).exactOptional(),
        activity_type: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    sValidator('json', CustomOrPostActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator(
      'param',
      z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() }),
    ),
    sValidator('json', ActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator(
      'param',
      z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    sValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    sValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    sValidator('query', z.object({ page: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator('param', z.object({ workspace_slug: z.string(), member_slug: z.string() })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/notes/:id',
    sValidator(
      'param',
      z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['name', 'website', 'members_count', 'employees_count']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id',
    sValidator('param', z.object({ workspace_slug: z.string(), organization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/organizations/:organization_id',
    sValidator('param', z.object({ workspace_slug: z.string(), organization_id: z.string() })),
    sValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/activities',
    sValidator('param', z.object({ workspace_slug: z.string(), organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z.string().exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
        sort: z.enum(['occurred_at', 'member']).exactOptional(),
        activity_type: z
          .enum(['content', 'custom', 'discord', 'discourse', 'github', 'slack', 'twitter'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/members',
    sValidator('param', z.object({ workspace_slug: z.string(), organization_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z.string().exactOptional(),
        items: z.enum(['10', '50', '100']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/reports',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator(
      'query',
      z.object({
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
        relative: z.string().exactOptional(),
        properties: z.string().exactOptional(),
        activity_type: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/webhooks',
    sValidator('param', z.object({ workspace_slug: z.string() })),
    sValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', z.object({ workspace_slug: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', z.object({ workspace_slug: z.string(), id: z.string() })),
    sValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', z.object({ workspace_slug: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
