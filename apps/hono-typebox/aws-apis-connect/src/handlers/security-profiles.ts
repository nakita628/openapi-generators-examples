import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagValueSchema,
  SecurityProfilePermissionSchema,
  SecurityProfilePolicyValueSchema,
  TagRestrictedResourceNameSchema,
} from '../components'

export const securityProfilesHandler = new Hono()
  .put(
    '/security-profiles/:InstanceId',
    tbValidator(
      'param',
      Type.Object({ InstanceId: Type.String({ minLength: 1, maxLength: 100 }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SecurityProfileName: Type.String({
          pattern: '^[ a-zA-Z0-9_@-]+$',
          minLength: 1,
          maxLength: 127,
          description: 'The name of the security profile.',
        }),
        Description: Type.Optional(
          Type.String({ maxLength: 250, description: 'The description of the security profile.' }),
        ),
        Permissions: Type.Optional(
          Type.Array(SecurityProfilePermissionSchema, {
            maxItems: 500,
            description:
              'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
          }),
        ),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
        ),
        AllowedAccessControlTags: Type.Optional(
          Type.Record(Type.String(), SecurityProfilePolicyValueSchema, {
            maxProperties: 2,
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          }),
        ),
        TagRestrictedResources: Type.Optional(
          Type.Array(TagRestrictedResourceNameSchema, {
            maxItems: 10,
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    tbValidator(
      'param',
      Type.Object({
        SecurityProfileId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    tbValidator(
      'param',
      Type.Object({
        SecurityProfileId: Type.String(),
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Description: Type.Optional(
          Type.String({ maxLength: 250, description: 'The description of the security profile.' }),
        ),
        Permissions: Type.Optional(
          Type.Array(SecurityProfilePermissionSchema, {
            maxItems: 500,
            description:
              'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          }),
        ),
        AllowedAccessControlTags: Type.Optional(
          Type.Record(Type.String(), SecurityProfilePolicyValueSchema, {
            maxProperties: 2,
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          }),
        ),
        TagRestrictedResources: Type.Optional(
          Type.Array(TagRestrictedResourceNameSchema, {
            maxItems: 10,
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    tbValidator(
      'param',
      Type.Object({
        InstanceId: Type.String({ minLength: 1, maxLength: 100 }),
        SecurityProfileId: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
