import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivitySchema = v.object({
  activity_type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
      ),
    ),
  ),
  activity_type_key: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(v.string(), v.description('A description of the activity; displayed in the timeline')),
  ),
  key: v.optional(
    v.pipe(
      v.string(),
      v.description('Supply a key that must be unique or leave blank to have one generated.'),
    ),
  ),
  link: v.optional(
    v.pipe(v.string(), v.description('A URL for the activity; displayed in the timeline')),
  ),
  link_text: v.optional(v.pipe(v.string(), v.description('The text for the timeline link'))),
  occurred_at: v.optional(
    v.pipe(v.string(), v.description('The date and time the activity occurred; defaults to now')),
  ),
  properties: v.optional(
    v.pipe(
      v.object({}),
      v.description('Key-value pairs to provide contextual metadata about an activity.'),
    ),
  ),
  title: v.pipe(v.string(), v.description('A title for the activity; displayed in the timeline')),
  weight: v.optional(
    v.pipe(
      v.string(),
      v.description('A custom weight to be used in filters and reports; defaults to 1.'),
    ),
  ),
})

export type Activity = v.InferOutput<typeof ActivitySchema>

export const MemberSchema = v.partial(
  v.object({
    bio: v.string(),
    birthday: v.string(),
    company: v.string(),
    devto: v.pipe(v.string(), v.description("The member's DEV username")),
    email: v.pipe(v.string(), v.description("The member's email")),
    github: v.pipe(v.string(), v.description("The member's GitHub username")),
    linkedin: v.pipe(
      v.string(),
      v.description("The member's LinkedIn username, without the in/ or pub/"),
    ),
    location: v.string(),
    name: v.string(),
    pronouns: v.string(),
    shipping_address: v.string(),
    slug: v.string(),
    tag_list: v.pipe(
      v.string(),
      v.description('Deprecated: Please use the tags attribute instead'),
    ),
    tags: v.pipe(
      v.string(),
      v.description('Replaces all tags for the member; comma-separated string or array'),
    ),
    tags_to_add: v.pipe(
      v.string(),
      v.description('Adds tags to member; comma-separated string or array'),
    ),
    teammate: v.boolean(),
    title: v.string(),
    tshirt: v.string(),
    twitter: v.pipe(v.string(), v.description("The member's Twitter username")),
    url: v.string(),
  }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const ActivityWithMemberSchema = v.intersect([
  ActivitySchema,
  v.partial(v.object({ member: MemberSchema })),
])

export type ActivityWithMember = v.InferOutput<typeof ActivityWithMemberSchema>

export const PostActivitySchema = v.object({
  activity_type: v.literal('content'),
  occurred_at: v.optional(
    v.pipe(
      v.string(),
      v.description('The date and time at which the content was published; defaults to now'),
    ),
  ),
  url: v.pipe(v.string(), v.description('The url representing the post')),
})

export type PostActivity = v.InferOutput<typeof PostActivitySchema>

export const PostActivityWithMemberSchema = v.intersect([
  PostActivitySchema,
  v.partial(v.object({ member: MemberSchema })),
])

export type PostActivityWithMember = v.InferOutput<typeof PostActivityWithMemberSchema>

export const IdentitySchema = v.pipe(
  v.object({
    email: v.optional(
      v.pipe(v.string(), v.description('The email of the person in the source system')),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('The name of the person in the source system')),
    ),
    source: v.pipe(
      v.string(),
      v.description(
        'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
      ),
    ),
    source_host: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the location of the source, such as the host of a Discourse instance',
        ),
      ),
    ),
    uid: v.optional(
      v.pipe(v.string(), v.description('The uid of the person in the source system')),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For custom identities, an optional link to the profile on the source system',
        ),
      ),
    ),
    username: v.optional(
      v.pipe(v.string(), v.description('The username of the person in the source system')),
    ),
  }),
  v.description(
    'Represents an email address, a profile on networks like github and twitter, or a record in another system.',
  ),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ActivityAndIdentitySchema = v.partial(
  v.object({
    activity: v.union([ActivityWithMemberSchema, PostActivityWithMemberSchema]),
    identity: IdentitySchema,
  }),
)

export type ActivityAndIdentity = v.InferOutput<typeof ActivityAndIdentitySchema>

export const AlertSchema = v.object({
  activity_types: v.optional(v.array(v.string())),
  event_type: v.optional(v.string()),
  member_tags: v.optional(v.array(v.string())),
  name: v.string(),
})

export type Alert = v.InferOutput<typeof AlertSchema>

export const CustomOrPostActivitySchema = v.union([ActivitySchema, PostActivitySchema])

export type CustomOrPostActivity = v.InferOutput<typeof CustomOrPostActivitySchema>

export const DestinationSchema = v.object({
  alerts: v.optional(v.array(AlertSchema)),
  name: v.string(),
  url: v.string(),
})

export type Destination = v.InferOutput<typeof DestinationSchema>

export const MemberAndIdentitySchema = v.partial(
  v.object({ identity: IdentitySchema, member: MemberSchema }),
)

export type MemberAndIdentity = v.InferOutput<typeof MemberAndIdentitySchema>

export const NoteSchema = v.object({ body: v.string() })

export type Note = v.InferOutput<typeof NoteSchema>

export const OrganizationSchema = v.object({
  crm_uid: v.optional(
    v.pipe(v.string(), v.description('The unique identifier of the organization in your CRM.')),
  ),
  crm_url: v.pipe(v.string(), v.description('A link to the organization profile in your CRM.')),
  deal_closed_date: v.optional(
    v.pipe(v.string(), v.description('The date the organization became a customer.')),
  ),
  lifecycle_stage: v.pipe(
    v.string(),
    v.description('The current stage of the organization in the marketing or sales process.'),
  ),
  owner_email: v.optional(
    v.pipe(
      v.string(),
      v.description('The email of the team member who is in charge of the organization.'),
    ),
  ),
  owner_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the team member who is in charge of the organization.'),
    ),
  ),
  price_plan: v.optional(
    v.pipe(v.string(), v.description('The pricing plan the organization is on.')),
  ),
  source: v.pipe(
    v.string(),
    v.description('The name of the CRM you use for tracking the organization.'),
  ),
})

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const WebhookSubscriptionSchema = v.object({
  activity_tags: v.optional(v.array(v.string())),
  activity_types: v.optional(v.array(v.string())),
  event_type: v.string(),
  member_tags: v.optional(v.array(v.string())),
  name: v.string(),
  secret: v.optional(v.string()),
  url: v.string(),
})

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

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
  param: v.object({ workspace_slug: v.string() }),
  query: v.partial(
    v.object({
      include_orbit_level_counts: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const getWorkspaceSlugActivitiesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  query: v.partial(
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
})

export const postWorkspaceSlugActivitiesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  json: ActivityAndIdentitySchema,
})

export const getWorkspaceSlugActivitiesIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), id: v.string() }),
})

export const getWorkspaceSlugActivityTypesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
})

export const getWorkspaceSlugMembersHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  query: v.partial(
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
})

export const postWorkspaceSlugMembersHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  json: MemberAndIdentitySchema,
})

export const getWorkspaceSlugMembersFindHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  query: v.partial(
    v.object({
      source: v.string(),
      source_host: v.string(),
      uid: v.string(),
      username: v.string(),
      email: v.string(),
      github: v.string(),
    }),
  ),
})

export const getWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
})

export const putWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
  json: MemberSchema,
})

export const deleteWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
})

export const getWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
  query: v.partial(
    v.object({
      page: v.string(),
      direction: v.picklist(['ASC', 'DESC']),
      items: v.picklist(['10', '50', '100']),
      sort: v.picklist(['occurred_at', 'member']),
      activity_type: v.string(),
      type: v.string(),
    }),
  ),
})

export const postWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
  json: CustomOrPostActivitySchema,
})

export const putWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() }),
  json: ActivitySchema,
})

export const deleteWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() }),
})

export const postWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
  json: IdentitySchema,
})

export const deleteWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
  json: IdentitySchema,
})

export const getWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
  query: v.partial(v.object({ page: v.string() })),
})

export const postWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string() }),
  json: NoteSchema,
})

export const putWorkspaceSlugMembersMemberSlugNotesIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), member_slug: v.string(), id: v.string() }),
  json: NoteSchema,
})

export const getWorkspaceSlugOrganizationsHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  query: v.partial(
    v.object({
      query: v.string(),
      page: v.string(),
      direction: v.picklist(['ASC', 'DESC']),
      items: v.picklist(['10', '50', '100']),
      sort: v.picklist(['name', 'website', 'members_count', 'employees_count']),
    }),
  ),
})

export const getWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), organization_id: v.string() }),
})

export const putWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), organization_id: v.string() }),
  json: OrganizationSchema,
})

export const getWorkspaceSlugOrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), organization_id: v.string() }),
  query: v.partial(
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
})

export const getWorkspaceSlugOrganizationsOrganizationIdMembersHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), organization_id: v.string() }),
  query: v.partial(v.object({ page: v.string(), items: v.picklist(['10', '50', '100']) })),
})

export const getWorkspaceSlugReportsHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  query: v.partial(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      relative: v.string(),
      properties: v.string(),
      activity_type: v.string(),
      type: v.string(),
    }),
  ),
})

export const getWorkspaceSlugWebhooksHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
})

export const postWorkspaceSlugWebhooksHandler = defineHandler({
  param: v.object({ workspace_slug: v.string() }),
  json: WebhookSubscriptionSchema,
})

export const getWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), id: v.string() }),
})

export const putWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), id: v.string() }),
  json: WebhookSubscriptionSchema,
})

export const deleteWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: v.object({ workspace_slug: v.string(), id: v.string() }),
})
