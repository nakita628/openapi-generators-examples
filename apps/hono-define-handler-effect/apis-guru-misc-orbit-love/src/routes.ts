import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActivitySchema = Schema.Struct({
  activity_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
    }),
  ),
  activity_type_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the activity; displayed in the timeline',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Supply a key that must be unique or leave blank to have one generated.',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL for the activity; displayed in the timeline' }),
  ),
  link_text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text for the timeline link' }),
  ),
  occurred_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time the activity occurred; defaults to now',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Key-value pairs to provide contextual metadata about an activity.',
    }),
  ),
  title: Schema.String.annotate({
    description: 'A title for the activity; displayed in the timeline',
  }),
  weight: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A custom weight to be used in filters and reports; defaults to 1.',
    }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const MemberSchema = Schema.Struct({
  bio: Schema.optionalKey(Schema.String),
  birthday: Schema.optionalKey(Schema.String),
  company: Schema.optionalKey(Schema.String),
  devto: Schema.optionalKey(Schema.String.annotate({ description: "The member's DEV username" })),
  email: Schema.optionalKey(Schema.String.annotate({ description: "The member's email" })),
  github: Schema.optionalKey(
    Schema.String.annotate({ description: "The member's GitHub username" }),
  ),
  linkedin: Schema.optionalKey(
    Schema.String.annotate({
      description: "The member's LinkedIn username, without the in/ or pub/",
    }),
  ),
  location: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  pronouns: Schema.optionalKey(Schema.String),
  shipping_address: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  tag_list: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated: Please use the tags attribute instead' }),
  ),
  tags: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Replaces all tags for the member; comma-separated string or array',
    }),
  ),
  tags_to_add: Schema.optionalKey(
    Schema.String.annotate({ description: 'Adds tags to member; comma-separated string or array' }),
  ),
  teammate: Schema.optionalKey(Schema.Boolean),
  title: Schema.optionalKey(Schema.String),
  tshirt: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(
    Schema.String.annotate({ description: "The member's Twitter username" }),
  ),
  url: Schema.optionalKey(Schema.String),
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const ActivityWithMemberSchema = (() => {
  const M0 = ActivitySchema
  const M1 = Schema.Struct({ member: Schema.optionalKey(MemberSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ActivityWithMember = Schema.Schema.Type<typeof ActivityWithMemberSchema>

export const PostActivitySchema = Schema.Struct({
  activity_type: Schema.Literal('content'),
  occurred_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time at which the content was published; defaults to now',
    }),
  ),
  url: Schema.String.annotate({ description: 'The url representing the post' }),
})

export type PostActivity = Schema.Schema.Type<typeof PostActivitySchema>

export const PostActivityWithMemberSchema = (() => {
  const M0 = PostActivitySchema
  const M1 = Schema.Struct({ member: Schema.optionalKey(MemberSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PostActivityWithMember = Schema.Schema.Type<typeof PostActivityWithMemberSchema>

export const IdentitySchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email of the person in the source system' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the person in the source system' }),
  ),
  source: Schema.String.annotate({
    description:
      'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
  }),
  source_host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies the location of the source, such as the host of a Discourse instance',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The uid of the person in the source system' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For custom identities, an optional link to the profile on the source system',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username of the person in the source system' }),
  ),
}).annotate({
  description:
    'Represents an email address, a profile on networks like github and twitter, or a record in another system.',
})

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const ActivityAndIdentitySchema = Schema.Struct({
  activity: Schema.optionalKey(
    Schema.Union([ActivityWithMemberSchema, PostActivityWithMemberSchema]),
  ),
  identity: Schema.optionalKey(IdentitySchema),
})

export type ActivityAndIdentity = Schema.Schema.Type<typeof ActivityAndIdentitySchema>

export const AlertSchema = Schema.Struct({
  activity_types: Schema.optionalKey(Schema.Array(Schema.String)),
  event_type: Schema.optionalKey(Schema.String),
  member_tags: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.String,
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const CustomOrPostActivitySchema = Schema.Union([ActivitySchema, PostActivitySchema])

export type CustomOrPostActivity = Schema.Schema.Type<typeof CustomOrPostActivitySchema>

export const DestinationSchema = Schema.Struct({
  alerts: Schema.optionalKey(Schema.Array(AlertSchema)),
  name: Schema.String,
  url: Schema.String,
})

export type Destination = Schema.Schema.Type<typeof DestinationSchema>

export const MemberAndIdentitySchema = Schema.Struct({
  identity: Schema.optionalKey(IdentitySchema),
  member: Schema.optionalKey(MemberSchema),
})

export type MemberAndIdentity = Schema.Schema.Type<typeof MemberAndIdentitySchema>

export const NoteSchema = Schema.Struct({ body: Schema.String })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const OrganizationSchema = Schema.Struct({
  crm_uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the organization in your CRM.',
    }),
  ),
  crm_url: Schema.String.annotate({
    description: 'A link to the organization profile in your CRM.',
  }),
  deal_closed_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the organization became a customer.' }),
  ),
  lifecycle_stage: Schema.String.annotate({
    description: 'The current stage of the organization in the marketing or sales process.',
  }),
  owner_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the team member who is in charge of the organization.',
    }),
  ),
  owner_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the team member who is in charge of the organization.',
    }),
  ),
  price_plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pricing plan the organization is on.' }),
  ),
  source: Schema.String.annotate({
    description: 'The name of the CRM you use for tracking the organization.',
  }),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const WebhookSubscriptionSchema = Schema.Struct({
  activity_tags: Schema.optionalKey(Schema.Array(Schema.String)),
  activity_types: Schema.optionalKey(Schema.Array(Schema.String)),
  event_type: Schema.String,
  member_tags: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.String,
  secret: Schema.optionalKey(Schema.String),
  url: Schema.String,
})

export type WebhookSubscription = Schema.Schema.Type<typeof WebhookSubscriptionSchema>

export const ApiKeySecurityScheme = {
  description:
    'Provide the API key in a query param called api_key. This is the least secure method, please use only for testing.',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
export const BearerSecurityScheme = {
  description:
    "Provide a Authorization header with format 'Bearer <api_key>'. This is the recommended approach. Make sure to include the 'Bearer' part in the text box here.",
  scheme: 'bearer',
  type: 'http',
}

export const getUserHandler = defineHandler({})

export const getWorkspacesHandler = defineHandler({})

export const getWorkspacesWorkspaceSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_orbit_level_counts: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getWorkspaceSlugActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
})

export const postWorkspaceSlugActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  json: Schema.toStandardSchemaV1(ActivityAndIdentitySchema),
})

export const getWorkspaceSlugActivitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
  ),
})

export const getWorkspaceSlugActivityTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
})

export const getWorkspaceSlugMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
})

export const postWorkspaceSlugMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  json: Schema.toStandardSchemaV1(MemberAndIdentitySchema),
})

export const getWorkspaceSlugMembersFindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.optionalKey(Schema.String),
      source_host: Schema.optionalKey(Schema.String),
      uid: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      github: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
})

export const putWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(MemberSchema),
})

export const deleteWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
})

export const getWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
      items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
      sort: Schema.optionalKey(Schema.Literals(['occurred_at', 'member'])),
      activity_type: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CustomOrPostActivitySchema),
})

export const putWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ActivitySchema),
})

export const deleteWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String, id: Schema.String }),
  ),
})

export const postWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IdentitySchema),
})

export const deleteWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IdentitySchema),
})

export const getWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ page: Schema.optionalKey(Schema.String) })),
})

export const postWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(NoteSchema),
})

export const putWorkspaceSlugMembersMemberSlugNotesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, member_slug: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(NoteSchema),
})

export const getWorkspaceSlugOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
})

export const getWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
  ),
})

export const putWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getWorkspaceSlugOrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
})

export const getWorkspaceSlugOrganizationsOrganizationIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, organization_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(Schema.String),
      items: Schema.optionalKey(Schema.Literals(['10', '50', '100'])),
    }),
  ),
})

export const getWorkspaceSlugReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_date: Schema.optionalKey(Schema.String),
      end_date: Schema.optionalKey(Schema.String),
      relative: Schema.optionalKey(Schema.String),
      properties: Schema.optionalKey(Schema.String),
      activity_type: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWorkspaceSlugWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
})

export const postWorkspaceSlugWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workspace_slug: Schema.String })),
  json: Schema.toStandardSchemaV1(WebhookSubscriptionSchema),
})

export const getWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
  ),
})

export const putWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(WebhookSubscriptionSchema),
})

export const deleteWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workspace_slug: Schema.String, id: Schema.String }),
  ),
})
