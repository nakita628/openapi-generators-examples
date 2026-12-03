import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityWithMemberSchema,
  CustomOrPostActivitySchema,
  IdentitySchema,
  MemberSchema,
  PostActivityWithMemberSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getWorkspaceSlugActivities: t.procedure
    .input(
      type({
        workspace_slug: 'string',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugActivities: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        'activity?': type(ActivityWithMemberSchema).or(PostActivityWithMemberSchema),
        'identity?': IdentitySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivitiesId: t.procedure
    .input(type({ workspace_slug: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugActivityTypes: t.procedure.input(type({ workspace_slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspaceSlugMembers: t.procedure
    .input(
      type({
        workspace_slug: 'string',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembers: t.procedure
    .input(type({ workspace_slug: 'string', 'identity?': IdentitySchema, 'member?': MemberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersFind: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        'source?': 'string',
        'source_host?': 'string',
        'uid?': 'string',
        'username?': 'string',
        'email?': 'string',
        'github?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlug: t.procedure
    .input(type({ workspace_slug: 'string', member_slug: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlug: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        member_slug: 'string',
        'bio?': 'string',
        'birthday?': 'string',
        'company?': 'string',
        'devto?': type('string').describe("The member's DEV username"),
        'email?': type('string').describe("The member's email"),
        'github?': type('string').describe("The member's GitHub username"),
        'linkedin?': type('string').describe(
          "The member's LinkedIn username, without the in/ or pub/",
        ),
        'location?': 'string',
        'name?': 'string',
        'pronouns?': 'string',
        'shipping_address?': 'string',
        'slug?': 'string',
        'tag_list?': type('string').describe('Deprecated: Please use the tags attribute instead'),
        'tags?': type('string').describe(
          'Replaces all tags for the member; comma-separated string or array',
        ),
        'tags_to_add?': type('string').describe(
          'Adds tags to member; comma-separated string or array',
        ),
        'teammate?': 'boolean',
        'title?': 'string',
        'tshirt?': 'string',
        'twitter?': type('string').describe("The member's Twitter username"),
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlug: t.procedure
    .input(type({ workspace_slug: 'string', member_slug: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugActivities: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        member_slug: 'string',
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'sort?': "'occurred_at' | 'member'",
        'activity_type?': 'string',
        'type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugActivities: t.procedure
    .input(
      type({ workspace_slug: 'string', member_slug: 'string', body: CustomOrPostActivitySchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        member_slug: 'string',
        id: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugActivitiesId: t.procedure
    .input(type({ workspace_slug: 'string', member_slug: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugIdentities: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        member_slug: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugMembersMemberSlugIdentities: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        member_slug: 'string',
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(type({ workspace_slug: 'string', member_slug: 'string', 'page?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaceSlugMembersMemberSlugNotes: t.procedure
    .input(type({ workspace_slug: 'string', member_slug: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugMembersMemberSlugNotesId: t.procedure
    .input(type({ workspace_slug: 'string', member_slug: 'string', id: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizations: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        'query?': 'string',
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'sort?': "'name' | 'website' | 'members_count' | 'employees_count'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationId: t.procedure
    .input(type({ workspace_slug: 'string', organization_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugOrganizationsOrganizationId: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        organization_id: 'string',
        'crm_uid?': type('string').describe(
          'The unique identifier of the organization in your CRM.',
        ),
        crm_url: type('string').describe('A link to the organization profile in your CRM.'),
        'deal_closed_date?': type('string').describe(
          'The date the organization became a customer.',
        ),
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
        source: type('string').describe(
          'The name of the CRM you use for tracking the organization.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdActivities: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        organization_id: 'string',
        'page?': 'string',
        'direction?': "'ASC' | 'DESC'",
        'items?': "'10' | '50' | '100'",
        'sort?': "'occurred_at' | 'member'",
        'activity_type?':
          "'content' | 'custom' | 'discord' | 'discourse' | 'github' | 'slack' | 'twitter'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugOrganizationsOrganizationIdMembers: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        organization_id: 'string',
        'page?': 'string',
        'items?': "'10' | '50' | '100'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugReports: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        'start_date?': 'string',
        'end_date?': 'string',
        'relative?': 'string',
        'properties?': 'string',
        'activity_type?': 'string',
        'type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooks: t.procedure.input(type({ workspace_slug: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspaceSlugWebhooks: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        'activity_tags?': 'string[]',
        'activity_types?': 'string[]',
        event_type: 'string',
        'member_tags?': 'string[]',
        name: 'string',
        'secret?': 'string',
        url: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspaceSlugWebhooksId: t.procedure
    .input(type({ workspace_slug: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspaceSlugWebhooksId: t.procedure
    .input(
      type({
        workspace_slug: 'string',
        id: 'string',
        'activity_tags?': 'string[]',
        'activity_types?': 'string[]',
        event_type: 'string',
        'member_tags?': 'string[]',
        name: 'string',
        'secret?': 'string',
        url: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspaceSlugWebhooksId: t.procedure
    .input(type({ workspace_slug: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
