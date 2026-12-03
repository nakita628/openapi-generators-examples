import { t } from 'elysia'

export const ActivitySchema = t.Object(
  {
    activity_type: t.Optional(
      t.String({
        description:
          'The type of activity - what action was done by the member. This is a legacy field, use activity_type_key instead.',
      }),
    ),
    activity_type_key: t.Optional(
      t.String({
        description:
          'The key for a custom activity type for the workspace. Will create a new activity type if it does not exist.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'A description of the activity; displayed in the timeline' }),
    ),
    key: t.Optional(
      t.String({
        description: 'Supply a key that must be unique or leave blank to have one generated.',
      }),
    ),
    link: t.Optional(
      t.String({ description: 'A URL for the activity; displayed in the timeline' }),
    ),
    link_text: t.Optional(t.String({ description: 'The text for the timeline link' })),
    occurred_at: t.Optional(
      t.String({ description: 'The date and time the activity occurred; defaults to now' }),
    ),
    properties: t.Optional(
      t.Object(
        {},
        { description: 'Key-value pairs to provide contextual metadata about an activity.' },
      ),
    ),
    title: t.String({ description: 'A title for the activity; displayed in the timeline' }),
    weight: t.Optional(
      t.String({
        description: 'A custom weight to be used in filters and reports; defaults to 1.',
      }),
    ),
  },
  { title: 'Custom Activity' },
)

export const MemberSchema = t.Object({
  bio: t.Optional(t.String()),
  birthday: t.Optional(t.String()),
  company: t.Optional(t.String()),
  devto: t.Optional(t.String({ description: "The member's DEV username" })),
  email: t.Optional(t.String({ description: "The member's email" })),
  github: t.Optional(t.String({ description: "The member's GitHub username" })),
  linkedin: t.Optional(
    t.String({ description: "The member's LinkedIn username, without the in/ or pub/" }),
  ),
  location: t.Optional(t.String()),
  name: t.Optional(t.String()),
  pronouns: t.Optional(t.String()),
  shipping_address: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  tag_list: t.Optional(
    t.String({ description: 'Deprecated: Please use the tags attribute instead' }),
  ),
  tags: t.Optional(
    t.String({ description: 'Replaces all tags for the member; comma-separated string or array' }),
  ),
  tags_to_add: t.Optional(
    t.String({ description: 'Adds tags to member; comma-separated string or array' }),
  ),
  teammate: t.Optional(t.Boolean()),
  title: t.Optional(t.String()),
  tshirt: t.Optional(t.String()),
  twitter: t.Optional(t.String({ description: "The member's Twitter username" })),
  url: t.Optional(t.String()),
})

export const ActivityWithMemberSchema = t.Intersect(
  [ActivitySchema, t.Object({ member: t.Optional(MemberSchema) })],
  { title: 'Custom Activity' },
)

export const PostActivitySchema = t.Object(
  {
    activity_type: t.Literal('content'),
    occurred_at: t.Optional(
      t.String({
        description: 'The date and time at which the content was published; defaults to now',
      }),
    ),
    url: t.String({ description: 'The url representing the post' }),
  },
  { title: 'Content Activity' },
)

export const PostActivityWithMemberSchema = t.Intersect(
  [PostActivitySchema, t.Object({ member: t.Optional(MemberSchema) })],
  { title: 'Content Activity' },
)

export const IdentitySchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'The email of the person in the source system' })),
    name: t.Optional(t.String({ description: 'The name of the person in the source system' })),
    source: t.String({
      description:
        'The type of source: known values include github, twitter, discourse, email, linkedin, devto. Custom values can also be used',
    }),
    source_host: t.Optional(
      t.String({
        description:
          'Specifies the location of the source, such as the host of a Discourse instance',
      }),
    ),
    uid: t.Optional(t.String({ description: 'The uid of the person in the source system' })),
    url: t.Optional(
      t.String({
        description: 'For custom identities, an optional link to the profile on the source system',
      }),
    ),
    username: t.Optional(
      t.String({ description: 'The username of the person in the source system' }),
    ),
  },
  {
    description:
      'Represents an email address, a profile on networks like github and twitter, or a record in another system.',
  },
)

export const ActivityAndIdentitySchema = t.Object({
  activity: t.Optional(t.Union([ActivityWithMemberSchema, PostActivityWithMemberSchema])),
  identity: t.Optional(IdentitySchema),
})

export const AlertSchema = t.Object({
  activity_types: t.Optional(t.Array(t.String())),
  event_type: t.Optional(t.String()),
  member_tags: t.Optional(t.Array(t.String())),
  name: t.String(),
})

export const CustomOrPostActivitySchema = t.Union([ActivitySchema, PostActivitySchema])

export const DestinationSchema = t.Object({
  alerts: t.Optional(t.Array(AlertSchema)),
  name: t.String(),
  url: t.String(),
})

export const MemberAndIdentitySchema = t.Object({
  identity: t.Optional(IdentitySchema),
  member: t.Optional(MemberSchema),
})

export const NoteSchema = t.Object({ body: t.String() })

export const OrganizationSchema = t.Object({
  crm_uid: t.Optional(
    t.String({ description: 'The unique identifier of the organization in your CRM.' }),
  ),
  crm_url: t.String({ description: 'A link to the organization profile in your CRM.' }),
  deal_closed_date: t.Optional(
    t.String({ description: 'The date the organization became a customer.' }),
  ),
  lifecycle_stage: t.String({
    description: 'The current stage of the organization in the marketing or sales process.',
  }),
  owner_email: t.Optional(
    t.String({ description: 'The email of the team member who is in charge of the organization.' }),
  ),
  owner_name: t.Optional(
    t.String({ description: 'The name of the team member who is in charge of the organization.' }),
  ),
  price_plan: t.Optional(t.String({ description: 'The pricing plan the organization is on.' })),
  source: t.String({ description: 'The name of the CRM you use for tracking the organization.' }),
})

export const WebhookSubscriptionSchema = t.Object({
  activity_tags: t.Optional(t.Array(t.String())),
  activity_types: t.Optional(t.Array(t.String())),
  event_type: t.String(),
  member_tags: t.Optional(t.Array(t.String())),
  name: t.String(),
  secret: t.Optional(t.String()),
  url: t.String(),
})
