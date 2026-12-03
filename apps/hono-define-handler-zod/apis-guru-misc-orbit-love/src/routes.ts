import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivitySchema = z.object({
  activity_type: z
    .string()
    .meta({
      description:
        'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
    })
    .exactOptional(),
  activity_type_key: z
    .string()
    .meta({
      description:
        'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'A description of the activity; displayed in the timeline' })
    .exactOptional(),
  key: z
    .string()
    .meta({ description: 'Supply a key that must be unique or leave blank to have one generated.' })
    .exactOptional(),
  link: z
    .string()
    .meta({ description: 'A URL for the activity; displayed in the timeline' })
    .exactOptional(),
  link_text: z.string().meta({ description: 'The text for the timeline link' }).exactOptional(),
  occurred_at: z
    .string()
    .meta({ description: 'The date and time the activity occurred; defaults to now' })
    .exactOptional(),
  properties: z
    .object({})
    .meta({ description: 'Key-value pairs to provide contextual metadata about an activity.' })
    .exactOptional(),
  title: z.string().meta({ description: 'A title for the activity; displayed in the timeline' }),
  weight: z
    .string()
    .meta({ description: 'A custom weight to be used in filters and reports; defaults to 1.' })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const MemberSchema = z.object({
  bio: z.string().exactOptional(),
  birthday: z.string().exactOptional(),
  company: z.string().exactOptional(),
  devto: z.string().meta({ description: "The member's DEV username" }).exactOptional(),
  email: z.string().meta({ description: "The member's email" }).exactOptional(),
  github: z.string().meta({ description: "The member's GitHub username" }).exactOptional(),
  linkedin: z
    .string()
    .meta({ description: "The member's LinkedIn username, without the in/ or pub/" })
    .exactOptional(),
  location: z.string().exactOptional(),
  name: z.string().exactOptional(),
  pronouns: z.string().exactOptional(),
  shipping_address: z.string().exactOptional(),
  slug: z.string().exactOptional(),
  tag_list: z
    .string()
    .meta({ description: 'Deprecated: Please use the tags attribute instead' })
    .exactOptional(),
  tags: z
    .string()
    .meta({ description: 'Replaces all tags for the member; comma-separated string or array' })
    .exactOptional(),
  tags_to_add: z
    .string()
    .meta({ description: 'Adds tags to member; comma-separated string or array' })
    .exactOptional(),
  teammate: z.boolean().exactOptional(),
  title: z.string().exactOptional(),
  tshirt: z.string().exactOptional(),
  twitter: z.string().meta({ description: "The member's Twitter username" }).exactOptional(),
  url: z.string().exactOptional(),
})

export type Member = z.infer<typeof MemberSchema>

export const ActivityWithMemberSchema = z.intersection(
  ActivitySchema,
  z.object({ member: MemberSchema.exactOptional() }),
)

export type ActivityWithMember = z.infer<typeof ActivityWithMemberSchema>

export const PostActivitySchema = z.object({
  activity_type: z.literal('content'),
  occurred_at: z
    .string()
    .meta({ description: 'The date and time at which the content was published; defaults to now' })
    .exactOptional(),
  url: z.string().meta({ description: 'The url representing the post' }),
})

export type PostActivity = z.infer<typeof PostActivitySchema>

export const PostActivityWithMemberSchema = z.intersection(
  PostActivitySchema,
  z.object({ member: MemberSchema.exactOptional() }),
)

export type PostActivityWithMember = z.infer<typeof PostActivityWithMemberSchema>

export const IdentitySchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email of the person in the source system' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the person in the source system' })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description:
          'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
      }),
    source_host: z
      .string()
      .meta({
        description:
          'Specifies the location of the source, such as the host of a Discourse instance',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({ description: 'The uid of the person in the source system' })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'For custom identities, an optional link to the profile on the source system',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username of the person in the source system' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an email address, a profile on networks like github and twitter, or a record in another system.',
  })

export type Identity = z.infer<typeof IdentitySchema>

export const ActivityAndIdentitySchema = z.object({
  activity: z.xor([ActivityWithMemberSchema, PostActivityWithMemberSchema]).exactOptional(),
  identity: IdentitySchema.exactOptional(),
})

export type ActivityAndIdentity = z.infer<typeof ActivityAndIdentitySchema>

export const AlertSchema = z.object({
  activity_types: z.array(z.string()).exactOptional(),
  event_type: z.string().exactOptional(),
  member_tags: z.array(z.string()).exactOptional(),
  name: z.string(),
})

export type Alert = z.infer<typeof AlertSchema>

export const CustomOrPostActivitySchema = z.xor([ActivitySchema, PostActivitySchema])

export type CustomOrPostActivity = z.infer<typeof CustomOrPostActivitySchema>

export const DestinationSchema = z.object({
  alerts: z.array(AlertSchema).exactOptional(),
  name: z.string(),
  url: z.string(),
})

export type Destination = z.infer<typeof DestinationSchema>

export const MemberAndIdentitySchema = z.object({
  identity: IdentitySchema.exactOptional(),
  member: MemberSchema.exactOptional(),
})

export type MemberAndIdentity = z.infer<typeof MemberAndIdentitySchema>

export const NoteSchema = z.object({ body: z.string() })

export type Note = z.infer<typeof NoteSchema>

export const OrganizationSchema = z.object({
  crm_uid: z
    .string()
    .meta({ description: 'The unique identifier of the organization in your CRM.' })
    .exactOptional(),
  crm_url: z.string().meta({ description: 'A link to the organization profile in your CRM.' }),
  deal_closed_date: z
    .string()
    .meta({ description: 'The date the organization became a customer.' })
    .exactOptional(),
  lifecycle_stage: z
    .string()
    .meta({
      description: 'The current stage of the organization in the marketing or sales process.',
    }),
  owner_email: z
    .string()
    .meta({ description: 'The email of the team member who is in charge of the organization.' })
    .exactOptional(),
  owner_name: z
    .string()
    .meta({ description: 'The name of the team member who is in charge of the organization.' })
    .exactOptional(),
  price_plan: z
    .string()
    .meta({ description: 'The pricing plan the organization is on.' })
    .exactOptional(),
  source: z
    .string()
    .meta({ description: 'The name of the CRM you use for tracking the organization.' }),
})

export type Organization = z.infer<typeof OrganizationSchema>

export const WebhookSubscriptionSchema = z.object({
  activity_tags: z.array(z.string()).exactOptional(),
  activity_types: z.array(z.string()).exactOptional(),
  event_type: z.string(),
  member_tags: z.array(z.string()).exactOptional(),
  name: z.string(),
  secret: z.string().exactOptional(),
  url: z.string(),
})

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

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
  param: z.object({ workspace_slug: z.string() }),
  query: z.object({ include_orbit_level_counts: z.stringbool().exactOptional() }),
})

export const getWorkspaceSlugActivitiesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  query: z.object({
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
      .enum(['github', 'twitter', 'email', 'discourse', 'linkedin', 'devto', 'slack', 'discord'])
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
})

export const postWorkspaceSlugActivitiesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  json: ActivityAndIdentitySchema,
})

export const getWorkspaceSlugActivitiesIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), id: z.string() }),
})

export const getWorkspaceSlugActivityTypesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
})

export const getWorkspaceSlugMembersHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  query: z.object({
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
      .enum(['github', 'twitter', 'email', 'discourse', 'linkedin', 'devto', 'slack', 'discord'])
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
})

export const postWorkspaceSlugMembersHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  json: MemberAndIdentitySchema,
})

export const getWorkspaceSlugMembersFindHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  query: z.object({
    source: z.string().exactOptional(),
    source_host: z.string().exactOptional(),
    uid: z.string().exactOptional(),
    username: z.string().exactOptional(),
    email: z.string().exactOptional(),
    github: z.string().exactOptional(),
  }),
})

export const getWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
})

export const putWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
  json: MemberSchema,
})

export const deleteWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
})

export const getWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
  query: z.object({
    page: z.string().exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
    items: z.enum(['10', '50', '100']).exactOptional(),
    sort: z.enum(['occurred_at', 'member']).exactOptional(),
    activity_type: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
})

export const postWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
  json: CustomOrPostActivitySchema,
})

export const putWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() }),
  json: ActivitySchema,
})

export const deleteWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() }),
})

export const postWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
  json: IdentitySchema,
})

export const deleteWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
  json: IdentitySchema,
})

export const getWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
  query: z.object({ page: z.string().exactOptional() }),
})

export const postWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string() }),
  json: NoteSchema,
})

export const putWorkspaceSlugMembersMemberSlugNotesIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), member_slug: z.string(), id: z.string() }),
  json: NoteSchema,
})

export const getWorkspaceSlugOrganizationsHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  query: z.object({
    query: z.string().exactOptional(),
    page: z.string().exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
    items: z.enum(['10', '50', '100']).exactOptional(),
    sort: z.enum(['name', 'website', 'members_count', 'employees_count']).exactOptional(),
  }),
})

export const getWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), organization_id: z.string() }),
})

export const putWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), organization_id: z.string() }),
  json: OrganizationSchema,
})

export const getWorkspaceSlugOrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), organization_id: z.string() }),
  query: z.object({
    page: z.string().exactOptional(),
    direction: z.enum(['ASC', 'DESC']).exactOptional(),
    items: z.enum(['10', '50', '100']).exactOptional(),
    sort: z.enum(['occurred_at', 'member']).exactOptional(),
    activity_type: z
      .enum(['content', 'custom', 'discord', 'discourse', 'github', 'slack', 'twitter'])
      .exactOptional(),
  }),
})

export const getWorkspaceSlugOrganizationsOrganizationIdMembersHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), organization_id: z.string() }),
  query: z.object({
    page: z.string().exactOptional(),
    items: z.enum(['10', '50', '100']).exactOptional(),
  }),
})

export const getWorkspaceSlugReportsHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  query: z.object({
    start_date: z.string().exactOptional(),
    end_date: z.string().exactOptional(),
    relative: z.string().exactOptional(),
    properties: z.string().exactOptional(),
    activity_type: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
})

export const getWorkspaceSlugWebhooksHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
})

export const postWorkspaceSlugWebhooksHandler = defineHandler({
  param: z.object({ workspace_slug: z.string() }),
  json: WebhookSubscriptionSchema,
})

export const getWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), id: z.string() }),
})

export const putWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), id: z.string() }),
  json: WebhookSubscriptionSchema,
})

export const deleteWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: z.object({ workspace_slug: z.string(), id: z.string() }),
})
