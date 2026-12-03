import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        affiliation: Type.Optional(Type.Union([Type.Literal('member'), Type.Literal('teammate')])),
        member_tags: Type.Optional(Type.String()),
        orbit: Type.Optional(Type.String()),
        activity_type: Type.Optional(
          Type.Union([
            Type.Literal('discourse:topic:created'),
            Type.Literal('discourse:post:liked'),
            Type.Literal('discourse:user:created'),
            Type.Literal('discourse:post:created'),
            Type.Literal('slack:message:sent'),
            Type.Literal('slack:thread:replied'),
            Type.Literal('slack:channel:joined'),
            Type.Literal('note:created'),
            Type.Literal('post:created'),
            Type.Literal('issues:opened'),
            Type.Literal('discord:message:sent'),
            Type.Literal('issue_comment:created'),
            Type.Literal('discord:thread:replied'),
            Type.Literal('custom:happened'),
            Type.Literal('dev:comment'),
            Type.Literal('discord:message:replied'),
            Type.Literal('discord:server:joined'),
            Type.Literal('insided:conversation:started'),
            Type.Literal('fork:created'),
            Type.Literal('insided:idea:replied'),
            Type.Literal('insided:article:created'),
            Type.Literal('discussions:discussion_created'),
            Type.Literal('insided:question:replied'),
            Type.Literal('discussions:comment'),
            Type.Literal('discussions:reply'),
            Type.Literal('insided:article:replied'),
            Type.Literal('insided:question:asked'),
            Type.Literal('insided:conversation:replied'),
            Type.Literal('insided:idea:submitted'),
            Type.Literal('reddit:comment'),
            Type.Literal('reddit:post'),
            Type.Literal('stackoverflow:answer'),
            Type.Literal('linkedin:comment'),
            Type.Literal('pull_requests:opened'),
            Type.Literal('pull_requests:merged'),
            Type.Literal('star:created'),
            Type.Literal('stackoverflow:question'),
            Type.Literal('tweet:sent'),
            Type.Literal('twitter:followed'),
            Type.Literal('youtube:comment'),
          ]),
        ),
        identity: Type.Optional(
          Type.Union([
            Type.Literal('github'),
            Type.Literal('twitter'),
            Type.Literal('email'),
            Type.Literal('discourse'),
            Type.Literal('linkedin'),
            Type.Literal('devto'),
            Type.Literal('slack'),
            Type.Literal('discord'),
          ]),
        ),
        'company[]': Type.Optional(Type.String()),
        'title[]': Type.Optional(Type.String()),
        'regions[]': Type.Optional(Type.String()),
        'countries[]': Type.Optional(Type.String()),
        'cities[]': Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
        relative: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        items: Type.Optional(
          Type.Union([Type.Literal('10'), Type.Literal('50'), Type.Literal('100')]),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('occurred_at'), Type.Literal('member')])),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/activities',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator('json', ActivityAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activities/:id',
    tbValidator('param', Type.Object({ workspace_slug: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activity_types',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        affiliation: Type.Optional(Type.Union([Type.Literal('member'), Type.Literal('teammate')])),
        member_tags: Type.Optional(Type.String()),
        orbit: Type.Optional(Type.String()),
        activity_type: Type.Optional(
          Type.Union([
            Type.Literal('discourse:topic:created'),
            Type.Literal('discourse:post:liked'),
            Type.Literal('discourse:user:created'),
            Type.Literal('discourse:post:created'),
            Type.Literal('slack:message:sent'),
            Type.Literal('slack:thread:replied'),
            Type.Literal('slack:channel:joined'),
            Type.Literal('note:created'),
            Type.Literal('post:created'),
            Type.Literal('issues:opened'),
            Type.Literal('discord:message:sent'),
            Type.Literal('issue_comment:created'),
            Type.Literal('discord:thread:replied'),
            Type.Literal('custom:happened'),
            Type.Literal('dev:comment'),
            Type.Literal('discord:message:replied'),
            Type.Literal('discord:server:joined'),
            Type.Literal('insided:conversation:started'),
            Type.Literal('fork:created'),
            Type.Literal('insided:idea:replied'),
            Type.Literal('insided:article:created'),
            Type.Literal('discussions:discussion_created'),
            Type.Literal('insided:question:replied'),
            Type.Literal('discussions:comment'),
            Type.Literal('discussions:reply'),
            Type.Literal('insided:article:replied'),
            Type.Literal('insided:question:asked'),
            Type.Literal('insided:conversation:replied'),
            Type.Literal('insided:idea:submitted'),
            Type.Literal('reddit:comment'),
            Type.Literal('reddit:post'),
            Type.Literal('stackoverflow:answer'),
            Type.Literal('linkedin:comment'),
            Type.Literal('pull_requests:opened'),
            Type.Literal('pull_requests:merged'),
            Type.Literal('star:created'),
            Type.Literal('stackoverflow:question'),
            Type.Literal('tweet:sent'),
            Type.Literal('twitter:followed'),
            Type.Literal('youtube:comment'),
          ]),
        ),
        identity: Type.Optional(
          Type.Union([
            Type.Literal('github'),
            Type.Literal('twitter'),
            Type.Literal('email'),
            Type.Literal('discourse'),
            Type.Literal('linkedin'),
            Type.Literal('devto'),
            Type.Literal('slack'),
            Type.Literal('discord'),
          ]),
        ),
        'company[]': Type.Optional(Type.String()),
        'title[]': Type.Optional(Type.String()),
        'regions[]': Type.Optional(Type.String()),
        'countries[]': Type.Optional(Type.String()),
        'cities[]': Type.Optional(Type.String()),
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
        relative: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        items: Type.Optional(
          Type.Union([Type.Literal('10'), Type.Literal('50'), Type.Literal('100')]),
        ),
        activities_count_min: Type.Optional(Type.String()),
        activities_count_max: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('activities_count'),
            Type.Literal('company'),
            Type.Literal('created_at'),
            Type.Literal('first_activity'),
            Type.Literal('github_followers'),
            Type.Literal('id'),
            Type.Literal('last_activity'),
            Type.Literal('location'),
            Type.Literal('love'),
            Type.Literal('name'),
            Type.Literal('orbit'),
            Type.Literal('reach'),
            Type.Literal('title'),
            Type.Literal('twitter_followers'),
            Type.Literal('updated_at'),
          ]),
        ),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator('json', MemberAndIdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/find',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        source: Type.Optional(Type.String()),
        source_host: Type.Optional(Type.String()),
        uid: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        github: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    tbValidator('json', MemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/activities',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        items: Type.Optional(
          Type.Union([Type.Literal('10'), Type.Literal('50'), Type.Literal('100')]),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('occurred_at'), Type.Literal('member')])),
        activity_type: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/activities',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    tbValidator('json', CustomOrPostActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/activities/:id',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String(), id: Type.String() }),
    ),
    tbValidator('json', ActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/activities/:id',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String(), id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/identities',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    tbValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/identities',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    tbValidator('json', IdentitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/notes',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    tbValidator('query', Type.Object({ page: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/notes',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String() }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/notes/:id',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), member_slug: Type.String(), id: Type.String() }),
    ),
    tbValidator('json', NoteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.Optional(Type.String()),
        page: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        items: Type.Optional(
          Type.Union([Type.Literal('10'), Type.Literal('50'), Type.Literal('100')]),
        ),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('name'),
            Type.Literal('website'),
            Type.Literal('members_count'),
            Type.Literal('employees_count'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), organization_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/organizations/:organization_id',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), organization_id: Type.String() }),
    ),
    tbValidator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/activities',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), organization_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String()),
        direction: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        items: Type.Optional(
          Type.Union([Type.Literal('10'), Type.Literal('50'), Type.Literal('100')]),
        ),
        sort: Type.Optional(Type.Union([Type.Literal('occurred_at'), Type.Literal('member')])),
        activity_type: Type.Optional(
          Type.Union([
            Type.Literal('content'),
            Type.Literal('custom'),
            Type.Literal('discord'),
            Type.Literal('discourse'),
            Type.Literal('github'),
            Type.Literal('slack'),
            Type.Literal('twitter'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/members',
    tbValidator(
      'param',
      Type.Object({ workspace_slug: Type.String(), organization_id: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(Type.String()),
        items: Type.Optional(
          Type.Union([Type.Literal('10'), Type.Literal('50'), Type.Literal('100')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/reports',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
        relative: Type.Optional(Type.String()),
        properties: Type.Optional(Type.String()),
        activity_type: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/webhooks',
    tbValidator('param', Type.Object({ workspace_slug: Type.String() })),
    tbValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks/:id',
    tbValidator('param', Type.Object({ workspace_slug: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/webhooks/:id',
    tbValidator('param', Type.Object({ workspace_slug: Type.String(), id: Type.String() })),
    tbValidator('json', WebhookSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/webhooks/:id',
    tbValidator('param', Type.Object({ workspace_slug: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
