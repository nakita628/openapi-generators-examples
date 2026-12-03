import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActivitySchema = type({
  'activity_type?': type('string').describe(
    'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
  ),
  'activity_type_key?': type('string').describe(
    'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
  ),
  'description?': type('string').describe(
    'A description of the activity; displayed in the timeline',
  ),
  'key?': type('string').describe(
    'Supply a key that must be unique or leave blank to have one generated.',
  ),
  'link?': type('string').describe('A URL for the activity; displayed in the timeline'),
  'link_text?': type('string').describe('The text for the timeline link'),
  'occurred_at?': type('string').describe(
    'The date and time the activity occurred; defaults to now',
  ),
  'properties?': type({}).describe(
    'Key-value pairs to provide contextual metadata about an activity.',
  ),
  title: type('string').describe('A title for the activity; displayed in the timeline'),
  'weight?': type('string').describe(
    'A custom weight to be used in filters and reports; defaults to 1.',
  ),
})

export type Activity = typeof ActivitySchema.infer

export const MemberSchema = type({
  'bio?': 'string',
  'birthday?': 'string',
  'company?': 'string',
  'devto?': type('string').describe("The member's DEV username"),
  'email?': type('string').describe("The member's email"),
  'github?': type('string').describe("The member's GitHub username"),
  'linkedin?': type('string').describe("The member's LinkedIn username, without the in/ or pub/"),
  'location?': 'string',
  'name?': 'string',
  'pronouns?': 'string',
  'shipping_address?': 'string',
  'slug?': 'string',
  'tag_list?': type('string').describe('Deprecated: Please use the tags attribute instead'),
  'tags?': type('string').describe(
    'Replaces all tags for the member; comma-separated string or array',
  ),
  'tags_to_add?': type('string').describe('Adds tags to member; comma-separated string or array'),
  'teammate?': 'boolean',
  'title?': 'string',
  'tshirt?': 'string',
  'twitter?': type('string').describe("The member's Twitter username"),
  'url?': 'string',
})

export type Member = typeof MemberSchema.infer

export const ActivityWithMemberSchema = type(ActivitySchema).and(type({ 'member?': MemberSchema }))

export type ActivityWithMember = typeof ActivityWithMemberSchema.infer

export const PostActivitySchema = type({
  activity_type: "'content'",
  'occurred_at?': type('string').describe(
    'The date and time at which the content was published; defaults to now',
  ),
  url: type('string').describe('The url representing the post'),
})

export type PostActivity = typeof PostActivitySchema.infer

export const PostActivityWithMemberSchema = type(PostActivitySchema).and(
  type({ 'member?': MemberSchema }),
)

export type PostActivityWithMember = typeof PostActivityWithMemberSchema.infer

export const IdentitySchema = type({
  'email?': type('string').describe('The email of the person in the source system'),
  'name?': type('string').describe('The name of the person in the source system'),
  source: type('string').describe(
    'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
  ),
  'source_host?': type('string').describe(
    'Specifies the location of the source, such as the host of a Discourse instance',
  ),
  'uid?': type('string').describe('The uid of the person in the source system'),
  'url?': type('string').describe(
    'For custom identities, an optional link to the profile on the source system',
  ),
  'username?': type('string').describe('The username of the person in the source system'),
}).describe(
  'Represents an email address, a profile on networks like github and twitter, or a record in another system.',
)

export type Identity = typeof IdentitySchema.infer

export const ActivityAndIdentitySchema = type({
  'activity?': type(ActivityWithMemberSchema).or(PostActivityWithMemberSchema),
  'identity?': IdentitySchema,
})

export type ActivityAndIdentity = typeof ActivityAndIdentitySchema.infer

export const AlertSchema = type({
  'activity_types?': 'string[]',
  'event_type?': 'string',
  'member_tags?': 'string[]',
  name: 'string',
})

export type Alert = typeof AlertSchema.infer

export const CustomOrPostActivitySchema = type(ActivitySchema).or(PostActivitySchema)

export type CustomOrPostActivity = typeof CustomOrPostActivitySchema.infer

export const DestinationSchema = type({
  'alerts?': type(AlertSchema).array(),
  name: 'string',
  url: 'string',
})

export type Destination = typeof DestinationSchema.infer

export const MemberAndIdentitySchema = type({
  'identity?': IdentitySchema,
  'member?': MemberSchema,
})

export type MemberAndIdentity = typeof MemberAndIdentitySchema.infer

export const NoteSchema = type({ body: 'string' })

export type Note = typeof NoteSchema.infer

export const OrganizationSchema = type({
  'crm_uid?': type('string').describe('The unique identifier of the organization in your CRM.'),
  crm_url: type('string').describe('A link to the organization profile in your CRM.'),
  'deal_closed_date?': type('string').describe('The date the organization became a customer.'),
  lifecycle_stage: type('string').describe(
    'The current stage of the organization in the marketing or sales process.',
  ),
  'owner_email?': type('string').describe(
    'The email of the team member who is in charge of the organization.',
  ),
  'owner_name?': type('string').describe(
    'The name of the team member who is in charge of the organization.',
  ),
  'price_plan?': type('string').describe('The pricing plan the organization is on.'),
  source: type('string').describe('The name of the CRM you use for tracking the organization.'),
})

export type Organization = typeof OrganizationSchema.infer

export const WebhookSubscriptionSchema = type({
  'activity_tags?': 'string[]',
  'activity_types?': 'string[]',
  event_type: 'string',
  'member_tags?': 'string[]',
  name: 'string',
  'secret?': 'string',
  url: 'string',
})

export type WebhookSubscription = typeof WebhookSubscriptionSchema.infer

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
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_orbit_level_counts?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getWorkspaceSlugActivitiesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postWorkspaceSlugActivitiesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  json: { '~standard': ActivityAndIdentitySchema['~standard'] },
})

export const getWorkspaceSlugActivitiesIdHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', id: 'string' })['~standard'] },
})

export const getWorkspaceSlugActivityTypesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
})

export const getWorkspaceSlugMembersHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postWorkspaceSlugMembersHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  json: { '~standard': MemberAndIdentitySchema['~standard'] },
})

export const getWorkspaceSlugMembersFindHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'source?': 'string',
      'source_host?': 'string',
      'uid?': 'string',
      'username?': 'string',
      'email?': 'string',
      'github?': 'string',
    })['~standard'],
  },
})

export const getWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
})

export const putWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
  json: { '~standard': MemberSchema['~standard'] },
})

export const deleteWorkspaceSlugMembersMemberSlugHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
})

export const getWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'items?': "'10' | '50' | '100'",
      'sort?': "'occurred_at' | 'member'",
      'activity_type?': 'string',
      'type?': 'string',
    })['~standard'],
  },
})

export const postWorkspaceSlugMembersMemberSlugActivitiesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
  json: { '~standard': CustomOrPostActivitySchema['~standard'] },
})

export const putWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: {
    '~standard': type({ workspace_slug: 'string', member_slug: 'string', id: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': ActivitySchema['~standard'] },
})

export const deleteWorkspaceSlugMembersMemberSlugActivitiesIdHandler = defineHandler({
  param: {
    '~standard': type({ workspace_slug: 'string', member_slug: 'string', id: 'string' })[
      '~standard'
    ],
  },
})

export const postWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
  json: { '~standard': IdentitySchema['~standard'] },
})

export const deleteWorkspaceSlugMembersMemberSlugIdentitiesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
  json: { '~standard': IdentitySchema['~standard'] },
})

export const getWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
  query: { '~standard': type({ 'page?': 'string' })['~standard'] },
})

export const postWorkspaceSlugMembersMemberSlugNotesHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', member_slug: 'string' })['~standard'] },
  json: { '~standard': NoteSchema['~standard'] },
})

export const putWorkspaceSlugMembersMemberSlugNotesIdHandler = defineHandler({
  param: {
    '~standard': type({ workspace_slug: 'string', member_slug: 'string', id: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': NoteSchema['~standard'] },
})

export const getWorkspaceSlugOrganizationsHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'query?': 'string',
      'page?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'items?': "'10' | '50' | '100'",
      'sort?': "'name' | 'website' | 'members_count' | 'employees_count'",
    })['~standard'],
  },
})

export const getWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: {
    '~standard': type({ workspace_slug: 'string', organization_id: 'string' })['~standard'],
  },
})

export const putWorkspaceSlugOrganizationsOrganizationIdHandler = defineHandler({
  param: {
    '~standard': type({ workspace_slug: 'string', organization_id: 'string' })['~standard'],
  },
  json: { '~standard': OrganizationSchema['~standard'] },
})

export const getWorkspaceSlugOrganizationsOrganizationIdActivitiesHandler = defineHandler({
  param: {
    '~standard': type({ workspace_slug: 'string', organization_id: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': 'string',
      'direction?': "'ASC' | 'DESC'",
      'items?': "'10' | '50' | '100'",
      'sort?': "'occurred_at' | 'member'",
      'activity_type?':
        "'content' | 'custom' | 'discord' | 'discourse' | 'github' | 'slack' | 'twitter'",
    })['~standard'],
  },
})

export const getWorkspaceSlugOrganizationsOrganizationIdMembersHandler = defineHandler({
  param: {
    '~standard': type({ workspace_slug: 'string', organization_id: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'page?': 'string', 'items?': "'10' | '50' | '100'" })['~standard'] },
})

export const getWorkspaceSlugReportsHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start_date?': 'string',
      'end_date?': 'string',
      'relative?': 'string',
      'properties?': 'string',
      'activity_type?': 'string',
      'type?': 'string',
    })['~standard'],
  },
})

export const getWorkspaceSlugWebhooksHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
})

export const postWorkspaceSlugWebhooksHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string' })['~standard'] },
  json: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const getWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', id: 'string' })['~standard'] },
})

export const putWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', id: 'string' })['~standard'] },
  json: { '~standard': WebhookSubscriptionSchema['~standard'] },
})

export const deleteWorkspaceSlugWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ workspace_slug: 'string', id: 'string' })['~standard'] },
})
