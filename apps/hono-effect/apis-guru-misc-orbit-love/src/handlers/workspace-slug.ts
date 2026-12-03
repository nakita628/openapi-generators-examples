import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliation: Schema.optionalKey(Schema.Literals(['member', 'teammate'])),
          member_tags: Schema.optionalKey(Schema.String),
          orbit: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(
            Schema.Literals([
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
          ),
          identity: Schema.optionalKey(
            Schema.Literals([
              'github',
              'twitter',
              'email',
              'discourse',
              'linkedin',
              'devto',
              'slack',
              'discord',
            ]),
          ),
          'company[]': Schema.optionalKey(Schema.String),
          'title[]': Schema.optionalKey(Schema.String),
          'regions[]': Schema.optionalKey(Schema.String),
          'countries[]': Schema.optionalKey(Schema.String),
          'cities[]': Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          relative: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(Schema.Literals(['occurred_at', 'member'])),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/activities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActivityAndIdentitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/activity_types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliation: Schema.optionalKey(Schema.Literals(['member', 'teammate'])),
          member_tags: Schema.optionalKey(Schema.String),
          orbit: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(
            Schema.Literals([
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
          ),
          identity: Schema.optionalKey(
            Schema.Literals([
              'github',
              'twitter',
              'email',
              'discourse',
              'linkedin',
              'devto',
              'slack',
              'discord',
            ]),
          ),
          'company[]': Schema.optionalKey(Schema.String),
          'title[]': Schema.optionalKey(Schema.String),
          'regions[]': Schema.optionalKey(Schema.String),
          'countries[]': Schema.optionalKey(Schema.String),
          'cities[]': Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          relative: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          activities_count_min: Schema.optionalKey(Schema.String),
          activities_count_max: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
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
          ),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemberAndIdentitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/find',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(Schema.String),
          source_host: Schema.optionalKey(Schema.String),
          uid: Schema.optionalKey(Schema.String),
          username: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          github: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MemberSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(Schema.Literals(['occurred_at', 'member'])),
          activity_type: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/activities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomOrPostActivitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ActivitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/activities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/members/:member_slug/identities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentitySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ page: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/members/:member_slug/notes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/members/:member_slug/notes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_slug: Schema.String,
          member_slug: Schema.String,
          id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NoteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(
            Schema.Literals(['name', 'website', 'members_count', 'employees_count']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/organizations/:organization_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/activities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
          sort: Schema.optionalKey(Schema.Literals(['occurred_at', 'member'])),
          activity_type: Schema.optionalKey(
            Schema.Literals([
              'content',
              'custom',
              'discord',
              'discourse',
              'github',
              'slack',
              'twitter',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/organizations/:organization_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.String),
          items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/reports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
          relative: Schema.optionalKey(Schema.String),
          properties: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:workspace_slug/webhooks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:workspace_slug/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:workspace_slug/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:workspace_slug/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
