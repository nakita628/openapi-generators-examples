import * as z from 'zod'

export const ActivitySchema = z
  .object({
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
      .meta({
        description: 'Supply a key that must be unique or leave blank to have one generated.',
      })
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
  .meta({ ref: 'activity' })

export type Activity = z.infer<typeof ActivitySchema>

export const MemberSchema = z
  .object({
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
  .meta({ ref: 'member' })

export type Member = z.infer<typeof MemberSchema>

export const ActivityWithMemberSchema = z
  .intersection(ActivitySchema, z.object({ member: MemberSchema.exactOptional() }))
  .meta({ ref: 'activity_with_member' })

export type ActivityWithMember = z.infer<typeof ActivityWithMemberSchema>

export const PostActivitySchema = z
  .object({
    activity_type: z.literal('content'),
    occurred_at: z
      .string()
      .meta({
        description: 'The date and time at which the content was published; defaults to now',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The url representing the post' }),
  })
  .meta({ ref: 'post_activity' })

export type PostActivity = z.infer<typeof PostActivitySchema>

export const PostActivityWithMemberSchema = z
  .intersection(PostActivitySchema, z.object({ member: MemberSchema.exactOptional() }))
  .meta({ ref: 'post_activity_with_member' })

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
  .meta({ ref: 'identity' })

export type Identity = z.infer<typeof IdentitySchema>

export const ActivityAndIdentitySchema = z
  .object({
    activity: z.xor([ActivityWithMemberSchema, PostActivityWithMemberSchema]).exactOptional(),
    identity: IdentitySchema.exactOptional(),
  })
  .meta({ ref: 'activity_and_identity' })

export type ActivityAndIdentity = z.infer<typeof ActivityAndIdentitySchema>

export const AlertSchema = z
  .object({
    activity_types: z.array(z.string()).exactOptional(),
    event_type: z.string().exactOptional(),
    member_tags: z.array(z.string()).exactOptional(),
    name: z.string(),
  })
  .meta({ ref: 'alert' })

export type Alert = z.infer<typeof AlertSchema>

export const CustomOrPostActivitySchema = z
  .xor([ActivitySchema, PostActivitySchema])
  .meta({ ref: 'custom_or_post_activity' })

export type CustomOrPostActivity = z.infer<typeof CustomOrPostActivitySchema>

export const DestinationSchema = z
  .object({ alerts: z.array(AlertSchema).exactOptional(), name: z.string(), url: z.string() })
  .meta({ ref: 'destination' })

export type Destination = z.infer<typeof DestinationSchema>

export const MemberAndIdentitySchema = z
  .object({ identity: IdentitySchema.exactOptional(), member: MemberSchema.exactOptional() })
  .meta({ ref: 'member_and_identity' })

export type MemberAndIdentity = z.infer<typeof MemberAndIdentitySchema>

export const NoteSchema = z.object({ body: z.string() }).meta({ ref: 'note' })

export type Note = z.infer<typeof NoteSchema>

export const OrganizationSchema = z
  .object({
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
  .meta({ ref: 'organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const WebhookSubscriptionSchema = z
  .object({
    activity_tags: z.array(z.string()).exactOptional(),
    activity_types: z.array(z.string()).exactOptional(),
    event_type: z.string(),
    member_tags: z.array(z.string()).exactOptional(),
    name: z.string(),
    secret: z.string().exactOptional(),
    url: z.string(),
  })
  .meta({ ref: 'webhook_subscription' })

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
