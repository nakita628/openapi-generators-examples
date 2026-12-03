import * as v from 'valibot'

export const ActivitySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const MemberSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const ActivityWithMemberSchema = v.pipe(
  v.intersect([ActivitySchema, v.partial(v.object({ member: MemberSchema }))]),
  v.metadata({ ref: 'activity_with_member' }),
)

export type ActivityWithMember = v.InferOutput<typeof ActivityWithMemberSchema>

export const PostActivitySchema = v.pipe(
  v.object({
    activity_type: v.literal('content'),
    occurred_at: v.optional(
      v.pipe(
        v.string(),
        v.description('The date and time at which the content was published; defaults to now'),
      ),
    ),
    url: v.pipe(v.string(), v.description('The url representing the post')),
  }),
  v.metadata({ ref: 'post_activity' }),
)

export type PostActivity = v.InferOutput<typeof PostActivitySchema>

export const PostActivityWithMemberSchema = v.pipe(
  v.intersect([PostActivitySchema, v.partial(v.object({ member: MemberSchema }))]),
  v.metadata({ ref: 'post_activity_with_member' }),
)

export type PostActivityWithMember = v.InferOutput<typeof PostActivityWithMemberSchema>

export const IdentitySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'identity' }),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const ActivityAndIdentitySchema = v.pipe(
  v.partial(
    v.object({
      activity: v.union([ActivityWithMemberSchema, PostActivityWithMemberSchema]),
      identity: IdentitySchema,
    }),
  ),
  v.metadata({ ref: 'activity_and_identity' }),
)

export type ActivityAndIdentity = v.InferOutput<typeof ActivityAndIdentitySchema>

export const AlertSchema = v.pipe(
  v.object({
    activity_types: v.optional(v.array(v.string())),
    event_type: v.optional(v.string()),
    member_tags: v.optional(v.array(v.string())),
    name: v.string(),
  }),
  v.metadata({ ref: 'alert' }),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const CustomOrPostActivitySchema = v.pipe(
  v.union([ActivitySchema, PostActivitySchema]),
  v.metadata({ ref: 'custom_or_post_activity' }),
)

export type CustomOrPostActivity = v.InferOutput<typeof CustomOrPostActivitySchema>

export const DestinationSchema = v.pipe(
  v.object({ alerts: v.optional(v.array(AlertSchema)), name: v.string(), url: v.string() }),
  v.metadata({ ref: 'destination' }),
)

export type Destination = v.InferOutput<typeof DestinationSchema>

export const MemberAndIdentitySchema = v.pipe(
  v.partial(v.object({ identity: IdentitySchema, member: MemberSchema })),
  v.metadata({ ref: 'member_and_identity' }),
)

export type MemberAndIdentity = v.InferOutput<typeof MemberAndIdentitySchema>

export const NoteSchema = v.pipe(v.object({ body: v.string() }), v.metadata({ ref: 'note' }))

export type Note = v.InferOutput<typeof NoteSchema>

export const OrganizationSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const WebhookSubscriptionSchema = v.pipe(
  v.object({
    activity_tags: v.optional(v.array(v.string())),
    activity_types: v.optional(v.array(v.string())),
    event_type: v.string(),
    member_tags: v.optional(v.array(v.string())),
    name: v.string(),
    secret: v.optional(v.string()),
    url: v.string(),
  }),
  v.metadata({ ref: 'webhook_subscription' }),
)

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
