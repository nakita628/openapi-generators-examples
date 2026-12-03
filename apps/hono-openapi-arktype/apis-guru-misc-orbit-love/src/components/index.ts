import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'activity' })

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
}).configure({ ref: 'member' })

export type Member = typeof MemberSchema.infer

export const ActivityWithMemberSchema = type(ActivitySchema)
  .and(type({ 'member?': MemberSchema }))
  .configure({ ref: 'activity_with_member' })

export type ActivityWithMember = typeof ActivityWithMemberSchema.infer

export const PostActivitySchema = type({
  activity_type: "'content'",
  'occurred_at?': type('string').describe(
    'The date and time at which the content was published; defaults to now',
  ),
  url: type('string').describe('The url representing the post'),
}).configure({ ref: 'post_activity' })

export type PostActivity = typeof PostActivitySchema.infer

export const PostActivityWithMemberSchema = type(PostActivitySchema)
  .and(type({ 'member?': MemberSchema }))
  .configure({ ref: 'post_activity_with_member' })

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
})
  .describe(
    'Represents an email address, a profile on networks like github and twitter, or a record in another system.',
  )
  .configure({ ref: 'identity' })

export type Identity = typeof IdentitySchema.infer

export const ActivityAndIdentitySchema = type({
  'activity?': type(ActivityWithMemberSchema).or(PostActivityWithMemberSchema),
  'identity?': IdentitySchema,
}).configure({ ref: 'activity_and_identity' })

export type ActivityAndIdentity = typeof ActivityAndIdentitySchema.infer

export const AlertSchema = type({
  'activity_types?': 'string[]',
  'event_type?': 'string',
  'member_tags?': 'string[]',
  name: 'string',
}).configure({ ref: 'alert' })

export type Alert = typeof AlertSchema.infer

export const CustomOrPostActivitySchema = type(ActivitySchema)
  .or(PostActivitySchema)
  .configure({ ref: 'custom_or_post_activity' })

export type CustomOrPostActivity = typeof CustomOrPostActivitySchema.infer

export const DestinationSchema = type({
  'alerts?': type(AlertSchema).array(),
  name: 'string',
  url: 'string',
}).configure({ ref: 'destination' })

export type Destination = typeof DestinationSchema.infer

export const MemberAndIdentitySchema = type({
  'identity?': IdentitySchema,
  'member?': MemberSchema,
}).configure({ ref: 'member_and_identity' })

export type MemberAndIdentity = typeof MemberAndIdentitySchema.infer

export const NoteSchema = type({ body: 'string' }).configure({ ref: 'note' })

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
}).configure({ ref: 'organization' })

export type Organization = typeof OrganizationSchema.infer

export const WebhookSubscriptionSchema = type({
  'activity_tags?': 'string[]',
  'activity_types?': 'string[]',
  event_type: 'string',
  'member_tags?': 'string[]',
  name: 'string',
  'secret?': 'string',
  url: 'string',
}).configure({ ref: 'webhook_subscription' })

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
