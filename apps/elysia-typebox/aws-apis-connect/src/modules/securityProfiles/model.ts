import { t, type UnwrapSchema } from 'elysia'
import {
  SecurityProfilePermissionSchema,
  SecurityProfilePolicyValueSchema,
  TagRestrictedResourceNameSchema,
  TagValueSchema,
} from '../../components/schemas'

export const SecurityProfilesModel = {
  CreateSecurityProfileParams: t.Object({ InstanceId: t.String({ minLength: 1, maxLength: 100 }) }),
  CreateSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSecurityProfileBody: t.Object({
    SecurityProfileName: t.String({
      pattern: '^[ a-zA-Z0-9_@-]+$',
      minLength: 1,
      maxLength: 127,
      description: 'The name of the security profile.',
    }),
    Description: t.Optional(
      t.String({ maxLength: 250, description: 'The description of the security profile.' }),
    ),
    Permissions: t.Optional(
      t.Array(SecurityProfilePermissionSchema, {
        maxItems: 500,
        description:
          'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
      }),
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ),
    AllowedAccessControlTags: t.Optional(
      t.Record(t.String(), SecurityProfilePolicyValueSchema, {
        maxProperties: 2,
        description:
          'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
      }),
    ),
    TagRestrictedResources: t.Optional(
      t.Array(TagRestrictedResourceNameSchema, {
        maxItems: 10,
        description:
          'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
      }),
    ),
  }),
  DescribeSecurityProfileParams: t.Object({
    SecurityProfileId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  DescribeSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSecurityProfileParams: t.Object({
    SecurityProfileId: t.String(),
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  UpdateSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSecurityProfileBody: t.Object({
    Description: t.Optional(
      t.String({ maxLength: 250, description: 'The description of the security profile.' }),
    ),
    Permissions: t.Optional(
      t.Array(SecurityProfilePermissionSchema, {
        maxItems: 500,
        description:
          'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
      }),
    ),
    AllowedAccessControlTags: t.Optional(
      t.Record(t.String(), SecurityProfilePolicyValueSchema, {
        maxProperties: 2,
        description:
          'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
      }),
    ),
    TagRestrictedResources: t.Optional(
      t.Array(TagRestrictedResourceNameSchema, {
        maxItems: 10,
        description:
          'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
      }),
    ),
  }),
  DeleteSecurityProfileParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
    SecurityProfileId: t.String(),
  }),
  DeleteSecurityProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type SecurityProfilesModel = {
  [k in keyof typeof SecurityProfilesModel]: UnwrapSchema<(typeof SecurityProfilesModel)[k]>
}
