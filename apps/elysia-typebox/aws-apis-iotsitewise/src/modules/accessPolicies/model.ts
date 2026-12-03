import { t, type UnwrapSchema } from 'elysia'
import {
  GroupIdentitySchema,
  IAMRoleIdentitySchema,
  IAMUserIdentitySchema,
  PortalResourceSchema,
  ProjectResourceSchema,
  TagValueSchema,
  UserIdentitySchema,
} from '../../components/schemas'

export const AccessPoliciesModel = {
  ListAccessPoliciesQuery: t.Object({
    identityType: t.Optional(t.UnionEnum(['USER', 'GROUP', 'IAM'], { default: undefined })),
    identityId: t.Optional(t.String({ pattern: '\\S+', minLength: 1, maxLength: 256 })),
    resourceType: t.Optional(t.UnionEnum(['PORTAL', 'PROJECT'], { default: undefined })),
    resourceId: t.Optional(
      t.String({
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    iamArn: t.Optional(t.String({ pattern: '.*', minLength: 1, maxLength: 1600 })),
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListAccessPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAccessPolicyBody: t.Object({
    accessPolicyIdentity: t.Object(
      {
        user: t.Optional(t.Intersect([UserIdentitySchema, t.Unknown()])),
        group: t.Optional(t.Intersect([GroupIdentitySchema, t.Unknown()])),
        iamUser: t.Optional(t.Intersect([IAMUserIdentitySchema, t.Unknown()])),
        iamRole: t.Optional(t.Intersect([IAMRoleIdentitySchema, t.Unknown()])),
      },
      {
        description:
          '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      },
    ),
    accessPolicyResource: t.Object(
      {
        portal: t.Optional(t.Intersect([PortalResourceSchema, t.Unknown()])),
        project: t.Optional(t.Intersect([ProjectResourceSchema, t.Unknown()])),
      },
      { description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.' },
    ),
    accessPolicyPermission: t.UnionEnum(['ADMINISTRATOR', 'VIEWER'], {
      description:
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      default: undefined,
    }),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ),
  }),
  DescribeAccessPolicyParams: t.Object({
    accessPolicyId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DescribeAccessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccessPolicyParams: t.Object({
    accessPolicyId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateAccessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAccessPolicyBody: t.Object({
    accessPolicyIdentity: t.Object(
      {
        user: t.Optional(t.Intersect([UserIdentitySchema, t.Unknown()])),
        group: t.Optional(t.Intersect([GroupIdentitySchema, t.Unknown()])),
        iamUser: t.Optional(t.Intersect([IAMUserIdentitySchema, t.Unknown()])),
        iamRole: t.Optional(t.Intersect([IAMRoleIdentitySchema, t.Unknown()])),
      },
      {
        description:
          '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
      },
    ),
    accessPolicyResource: t.Object(
      {
        portal: t.Optional(t.Intersect([PortalResourceSchema, t.Unknown()])),
        project: t.Optional(t.Intersect([ProjectResourceSchema, t.Unknown()])),
      },
      { description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.' },
    ),
    accessPolicyPermission: t.UnionEnum(['ADMINISTRATOR', 'VIEWER'], {
      description:
        'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
      default: undefined,
    }),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
  }),
  DeleteAccessPolicyParams: t.Object({
    accessPolicyId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeleteAccessPolicyQuery: t.Object({
    clientToken: t.Optional(t.String({ pattern: '\\S{36,64}', minLength: 36, maxLength: 64 })),
  }),
  DeleteAccessPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AccessPoliciesModel = {
  [k in keyof typeof AccessPoliciesModel]: UnwrapSchema<(typeof AccessPoliciesModel)[k]>
}
