import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          affiliation: v.picklist(['member', 'teammate']),
          member_tags: v.string(),
          orbit: v.string(),
          activity_type: v.picklist([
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
          ]),
          identity: v.picklist([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ]),
          'company[]': v.string(),
          'title[]': v.string(),
          'regions[]': v.string(),
          'countries[]': v.string(),
          'cities[]': v.string(),
          start_date: v.string(),
          end_date: v.string(),
          relative: v.string(),
          page: v.string(),
          direction: v.picklist(['ASC', 'DESC']),
          items: v.picklist(['10', '50', '100']),
          sort: v.picklist(['occurred_at', 'member']),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/activities',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator('json', ActivityAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activities/:id',
    sValidator('param', v.object({ workspace_slug: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activity_types',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          affiliation: v.picklist(['member', 'teammate']),
          member_tags: v.string(),
          orbit: v.string(),
          activity_type: v.picklist([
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
          ]),
          identity: v.picklist([
            'github',
            'twitter',
            'email',
            'discourse',
            'linkedin',
            'devto',
            'slack',
            'discord',
          ]),
          'company[]': v.string(),
          'title[]': v.string(),
          'regions[]': v.string(),
          'countries[]': v.string(),
          'cities[]': v.string(),
          start_date: v.string(),
          end_date: v.string(),
          relative: v.string(),
          query: v.string(),
          page: v.string(),
          direction: v.picklist(['ASC', 'DESC']),
          items: v.picklist(['10', '50', '100']),
          activities_count_min: v.string(),
          activities_count_max: v.string(),
          sort: v.picklist([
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
          ]),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator('json', MemberAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/find',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          source: v.string(),
          source_host: v.string(),
          uid: v.string(),
          username: v.string(),
          email: v.string(),
          github: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    sValidator('json', MemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.string(),
          direction: v.picklist(['ASC', 'DESC']),
          items: v.picklist(['10', '50', '100']),
          sort: v.picklist(['occurred_at', 'member']),
          activity_type: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    sValidator('json', CustomOrPostActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator(
      'param',
      v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() }),
    ),
    sValidator('json', ActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator(
      'param',
      v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    sValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    sValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    sValidator('query', v.partial(v.object({ page: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator('param', v.object({ workspace_slug: v.string(), member_slug: v.string() })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/notes/:id',
    sValidator(
      'param',
      v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() }),
    ),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          page: v.string(),
          direction: v.picklist(['ASC', 'DESC']),
          items: v.picklist(['10', '50', '100']),
          sort: v.picklist(['name', 'website', 'members_count', 'employees_count']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id',
    sValidator('param', v.object({ workspace_slug: v.string(), organization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/organizations/:organization_id',
    sValidator('param', v.object({ workspace_slug: v.string(), organization_id: v.string() })),
    sValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/activities',
    sValidator('param', v.object({ workspace_slug: v.string(), organization_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page: v.string(),
          direction: v.picklist(['ASC', 'DESC']),
          items: v.picklist(['10', '50', '100']),
          sort: v.picklist(['occurred_at', 'member']),
          activity_type: v.picklist([
            'content',
            'custom',
            'discord',
            'discourse',
            'github',
            'slack',
            'twitter',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/members',
    sValidator('param', v.object({ workspace_slug: v.string(), organization_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ page: v.string(), items: v.picklist(['10', '50', '100']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/reports',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          start_date: v.string(),
          end_date: v.string(),
          relative: v.string(),
          properties: v.string(),
          activity_type: v.string(),
          type: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/webhooks',
    sValidator('param', v.object({ workspace_slug: v.string() })),
    sValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', v.object({ workspace_slug: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', v.object({ workspace_slug: v.string(), id: v.string() })),
    sValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', v.object({ workspace_slug: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
