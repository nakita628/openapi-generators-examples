import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateAccessPolicyResponseSchema,
  DeleteAccessPolicyResponseSchema,
  DescribeAccessPolicyResponseSchema,
  GroupIdentitySchema,
  IAMRoleIdentitySchema,
  IAMUserIdentitySchema,
  ListAccessPoliciesResponseSchema,
  PortalResourceSchema,
  ProjectResourceSchema,
  TagValueSchema,
  UpdateAccessPolicyResponseSchema,
  UserIdentitySchema,
} from '../components'

const t = initTRPC.create()

export const accessPoliciesRouter = t.router({
  getAccessPolicies: t.procedure
    .input(
      type({
        'identityType?': "'USER' | 'GROUP' | 'IAM'",
        'identityId?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'resourceType?': "'PORTAL' | 'PROJECT'",
        'resourceId?': type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'iamArn?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListAccessPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccessPolicies: t.procedure
    .input(
      type({
        accessPolicyIdentity: type({
          'user?': type(UserIdentitySchema).and(
            type('unknown').describe('An IAM Identity Center user identity.'),
          ),
          'group?': type(GroupIdentitySchema).and(
            type('unknown').describe('An IAM Identity Center group identity.'),
          ),
          'iamUser?': type(IAMUserIdentitySchema).and(
            type('unknown').describe('An IAM user identity.'),
          ),
          'iamRole?': type(IAMRoleIdentitySchema).and(
            type('unknown').describe('An IAM role identity.'),
          ),
        }).describe(
          '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
        ),
        accessPolicyResource: type({
          'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
          'project?': type(ProjectResourceSchema).and(
            type('unknown').describe('A project resource.'),
          ),
        }).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
        accessPolicyPermission: type("'ADMINISTRATOR' | 'VIEWER'").describe(
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        ),
        'clientToken?': type('string')
          .and(/\S{36,64}/)
          .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      }),
    )
    .output(CreateAccessPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessPoliciesAccessPolicyId: t.procedure
    .input(
      type({
        accessPolicyId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DescribeAccessPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccessPoliciesAccessPolicyId: t.procedure
    .input(
      type({
        accessPolicyId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        accessPolicyIdentity: type({
          'user?': type(UserIdentitySchema).and(
            type('unknown').describe('An IAM Identity Center user identity.'),
          ),
          'group?': type(GroupIdentitySchema).and(
            type('unknown').describe('An IAM Identity Center group identity.'),
          ),
          'iamUser?': type(IAMUserIdentitySchema).and(
            type('unknown').describe('An IAM user identity.'),
          ),
          'iamRole?': type(IAMRoleIdentitySchema).and(
            type('unknown').describe('An IAM role identity.'),
          ),
        }).describe(
          '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
        ),
        accessPolicyResource: type({
          'portal?': type(PortalResourceSchema).and(type('unknown').describe('A portal resource.')),
          'project?': type(ProjectResourceSchema).and(
            type('unknown').describe('A project resource.'),
          ),
        }).describe('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
        accessPolicyPermission: type("'ADMINISTRATOR' | 'VIEWER'").describe(
          'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
        ),
        'clientToken?': type('string')
          .and(/\S{36,64}/)
          .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          ),
      }),
    )
    .output(UpdateAccessPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessPoliciesAccessPolicyId: t.procedure
    .input(
      type({
        accessPolicyId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'clientToken?': type('string')
          .and(/\S{36,64}/)
          .narrow((data, ctx) => [...data].length >= 36 || ctx.mustBe('at least 36 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteAccessPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
