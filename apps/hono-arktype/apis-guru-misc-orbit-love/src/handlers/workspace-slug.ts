import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator(
      'query',
      type({
        'affiliation?': "'member' | 'teammate'",
        'member_tags?': 'string',
        'orbit?': 'string',
        'activity_type?': type.enumerated(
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
        ),
        'identity?':
          "'github' | 'twitter' | 'email' | 'discourse' | 'linkedin' | 'devto' | 'slack' | 'discord'",
        'company[]?': 'string',
        'title[]?': 'string',
        'regions[]?': 'string',
        'countries[]?': 'string',
        'cities[]?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
        'relative?': 'string',
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'sort?': "'occurred_at' | 'member'",
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/activities',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator('json', ActivityAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activities/:id',
    sValidator('param', type({ workspace_slug: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activity_types',
    sValidator('param', type({ workspace_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator(
      'query',
      type({
        'affiliation?': "'member' | 'teammate'",
        'member_tags?': 'string',
        'orbit?': 'string',
        'activity_type?': type.enumerated(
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
        ),
        'identity?':
          "'github' | 'twitter' | 'email' | 'discourse' | 'linkedin' | 'devto' | 'slack' | 'discord'",
        'company[]?': 'string',
        'title[]?': 'string',
        'regions[]?': 'string',
        'countries[]?': 'string',
        'cities[]?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
        'relative?': 'string',
        'query?': 'string',
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'activities_count_min?': 'string',
        'activities_count_max?': 'string',
        'sort?':
          "'activities_count' | 'company' | 'created_at' | 'first_activity' | 'github_followers' | 'id' | 'last_activity' | 'location' | 'love' | 'name' | 'orbit' | 'reach' | 'title' | 'twitter_followers' | 'updated_at'",
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator('json', MemberAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/find',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator(
      'query',
      type({
        'source?': 'string',
        'source_host?': 'string',
        'uid?': 'string',
        'username?': 'string',
        'email?': 'string',
        'github?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    sValidator('json', MemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    sValidator(
      'query',
      type({
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'sort?': "'occurred_at' | 'member'",
        'activity_type?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    sValidator('json', CustomOrPostActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string', id: 'string' })),
    sValidator('json', ActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    sValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    sValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    sValidator('query', type({ 'page?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/notes/:id',
    sValidator('param', type({ workspace_slug: 'string', member_slug: 'string', id: 'string' })),
    sValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator(
      'query',
      type({
        'query?': 'string',
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'sort?': "'name' | 'website' | 'members_count' | 'employees_count'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id',
    sValidator('param', type({ workspace_slug: 'string', organization_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/organizations/:organization_id',
    sValidator('param', type({ workspace_slug: 'string', organization_id: 'string' })),
    sValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/activities',
    sValidator('param', type({ workspace_slug: 'string', organization_id: 'string' })),
    sValidator(
      'query',
      type({
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'sort?': "'occurred_at' | 'member'",
        'activity_type?':
          "'content' | 'custom' | 'discord' | 'discourse' | 'github' | 'slack' | 'twitter'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/members',
    sValidator('param', type({ workspace_slug: 'string', organization_id: 'string' })),
    sValidator('query', type({ 'page?': 'string', 'items?': "'10' | '50' | '100'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/reports',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'relative?': 'string',
        'properties?': 'string',
        'activity_type?': 'string',
        'type?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks',
    sValidator('param', type({ workspace_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/webhooks',
    sValidator('param', type({ workspace_slug: 'string' })),
    sValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', type({ workspace_slug: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', type({ workspace_slug: 'string', id: 'string' })),
    sValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/webhooks/:id',
    sValidator('param', type({ workspace_slug: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
