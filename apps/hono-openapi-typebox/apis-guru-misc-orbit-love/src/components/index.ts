import { Type, type Static } from 'typebox'

export const ActivitySchema = Type.Object(
  {
    activity_type: Type.Optional(
      Type.String({
        description:
          'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
      }),
    ),
    activity_type_key: Type.Optional(
      Type.String({
        description:
          'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A description of the activity; displayed in the timeline' }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'Supply a key that must be unique or leave blank to have one generated.',
      }),
    ),
    link: Type.Optional(
      Type.String({ description: 'A URL for the activity; displayed in the timeline' }),
    ),
    link_text: Type.Optional(Type.String({ description: 'The text for the timeline link' })),
    occurred_at: Type.Optional(
      Type.String({ description: 'The date and time the activity occurred; defaults to now' }),
    ),
    properties: Type.Optional(
      Type.Object(
        {},
        { description: 'Key-value pairs to provide contextual metadata about an activity.' },
      ),
    ),
    title: Type.String({ description: 'A title for the activity; displayed in the timeline' }),
    weight: Type.Optional(
      Type.String({
        description: 'A custom weight to be used in filters and reports; defaults to 1.',
      }),
    ),
  },
  { ref: 'activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const MemberSchema = Type.Object(
  {
    bio: Type.Optional(Type.String()),
    birthday: Type.Optional(Type.String()),
    company: Type.Optional(Type.String()),
    devto: Type.Optional(Type.String({ description: "The member's DEV username" })),
    email: Type.Optional(Type.String({ description: "The member's email" })),
    github: Type.Optional(Type.String({ description: "The member's GitHub username" })),
    linkedin: Type.Optional(
      Type.String({ description: "The member's LinkedIn username, without the in/ or pub/" }),
    ),
    location: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    pronouns: Type.Optional(Type.String()),
    shipping_address: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    tag_list: Type.Optional(
      Type.String({ description: 'Deprecated: Please use the tags attribute instead' }),
    ),
    tags: Type.Optional(
      Type.String({
        description: 'Replaces all tags for the member; comma-separated string or array',
      }),
    ),
    tags_to_add: Type.Optional(
      Type.String({ description: 'Adds tags to member; comma-separated string or array' }),
    ),
    teammate: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.String()),
    tshirt: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String({ description: "The member's Twitter username" })),
    url: Type.Optional(Type.String()),
  },
  { ref: 'member' },
)

export type Member = Static<typeof MemberSchema>

export const ActivityWithMemberSchema = Type.Intersect(
  [ActivitySchema, Type.Object({ member: Type.Optional(MemberSchema) })],
  { ref: 'activity_with_member' },
)

export type ActivityWithMember = Static<typeof ActivityWithMemberSchema>

export const PostActivitySchema = Type.Object(
  {
    activity_type: Type.Literal('content'),
    occurred_at: Type.Optional(
      Type.String({
        description: 'The date and time at which the content was published; defaults to now',
      }),
    ),
    url: Type.String({ description: 'The url representing the post' }),
  },
  { ref: 'post_activity' },
)

export type PostActivity = Static<typeof PostActivitySchema>

export const PostActivityWithMemberSchema = Type.Intersect(
  [PostActivitySchema, Type.Object({ member: Type.Optional(MemberSchema) })],
  { ref: 'post_activity_with_member' },
)

export type PostActivityWithMember = Static<typeof PostActivityWithMemberSchema>

export const IdentitySchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email of the person in the source system' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the person in the source system' }),
    ),
    source: Type.String({
      description:
        'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
    }),
    source_host: Type.Optional(
      Type.String({
        description:
          'Specifies the location of the source, such as the host of a Discourse instance',
      }),
    ),
    uid: Type.Optional(Type.String({ description: 'The uid of the person in the source system' })),
    url: Type.Optional(
      Type.String({
        description: 'For custom identities, an optional link to the profile on the source system',
      }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The username of the person in the source system' }),
    ),
  },
  {
    ref: 'identity',
    description:
      'Represents an email address, a profile on networks like github and twitter, or a record in another system.',
  },
)

export type Identity = Static<typeof IdentitySchema>

export const ActivityAndIdentitySchema = Type.Object(
  {
    activity: Type.Optional(Type.Union([ActivityWithMemberSchema, PostActivityWithMemberSchema])),
    identity: Type.Optional(IdentitySchema),
  },
  { ref: 'activity_and_identity' },
)

export type ActivityAndIdentity = Static<typeof ActivityAndIdentitySchema>

export const AlertSchema = Type.Object(
  {
    activity_types: Type.Optional(Type.Array(Type.String())),
    event_type: Type.Optional(Type.String()),
    member_tags: Type.Optional(Type.Array(Type.String())),
    name: Type.String(),
  },
  { ref: 'alert' },
)

export type Alert = Static<typeof AlertSchema>

export const CustomOrPostActivitySchema = Type.Union([ActivitySchema, PostActivitySchema], {
  ref: 'custom_or_post_activity',
})

export type CustomOrPostActivity = Static<typeof CustomOrPostActivitySchema>

export const DestinationSchema = Type.Object(
  { alerts: Type.Optional(Type.Array(AlertSchema)), name: Type.String(), url: Type.String() },
  { ref: 'destination' },
)

export type Destination = Static<typeof DestinationSchema>

export const MemberAndIdentitySchema = Type.Object(
  { identity: Type.Optional(IdentitySchema), member: Type.Optional(MemberSchema) },
  { ref: 'member_and_identity' },
)

export type MemberAndIdentity = Static<typeof MemberAndIdentitySchema>

export const NoteSchema = Type.Object({ body: Type.String() }, { ref: 'note' })

export type Note = Static<typeof NoteSchema>

export const OrganizationSchema = Type.Object(
  {
    crm_uid: Type.Optional(
      Type.String({ description: 'The unique identifier of the organization in your CRM.' }),
    ),
    crm_url: Type.String({ description: 'A link to the organization profile in your CRM.' }),
    deal_closed_date: Type.Optional(
      Type.String({ description: 'The date the organization became a customer.' }),
    ),
    lifecycle_stage: Type.String({
      description: 'The current stage of the organization in the marketing or sales process.',
    }),
    owner_email: Type.Optional(
      Type.String({
        description: 'The email of the team member who is in charge of the organization.',
      }),
    ),
    owner_name: Type.Optional(
      Type.String({
        description: 'The name of the team member who is in charge of the organization.',
      }),
    ),
    price_plan: Type.Optional(
      Type.String({ description: 'The pricing plan the organization is on.' }),
    ),
    source: Type.String({
      description: 'The name of the CRM you use for tracking the organization.',
    }),
  },
  { ref: 'organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const WebhookSubscriptionSchema = Type.Object(
  {
    activity_tags: Type.Optional(Type.Array(Type.String())),
    activity_types: Type.Optional(Type.Array(Type.String())),
    event_type: Type.String(),
    member_tags: Type.Optional(Type.Array(Type.String())),
    name: Type.String(),
    secret: Type.Optional(Type.String()),
    url: Type.String(),
  },
  { ref: 'webhook_subscription' },
)

export type WebhookSubscription = Static<typeof WebhookSubscriptionSchema>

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
