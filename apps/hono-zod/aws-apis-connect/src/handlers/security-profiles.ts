import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagValueSchema,
  SecurityProfilePermissionSchema,
  SecurityProfilePolicyValueSchema,
  TagRestrictedResourceNameSchema,
} from '../components'

export const securityProfilesHandler = new Hono()
  .put(
    '/security-profiles/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        SecurityProfileName: z
          .string()
          .regex(/^[ a-zA-Z0-9_@-]+$/)
          .min(1)
          .max(127)
          .meta({ description: 'The name of the security profile.' }),
        Description: z
          .string()
          .max(250)
          .meta({ description: 'The description of the security profile.' })
          .exactOptional(),
        Permissions: z
          .array(SecurityProfilePermissionSchema)
          .max(500)
          .meta({
            description:
              'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        AllowedAccessControlTags: z
          .record(z.string(), SecurityProfilePolicyValueSchema)
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          })
          .exactOptional(),
        TagRestrictedResources: z
          .array(TagRestrictedResourceNameSchema)
          .max(10)
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    sValidator(
      'param',
      z.object({ SecurityProfileId: z.string(), InstanceId: z.string().min(1).max(100) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    sValidator(
      'param',
      z.object({ SecurityProfileId: z.string(), InstanceId: z.string().min(1).max(100) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Description: z
          .string()
          .max(250)
          .meta({ description: 'The description of the security profile.' })
          .exactOptional(),
        Permissions: z
          .array(SecurityProfilePermissionSchema)
          .max(500)
          .meta({
            description:
              'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          })
          .exactOptional(),
        AllowedAccessControlTags: z
          .record(z.string(), SecurityProfilePolicyValueSchema)
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          })
          .exactOptional(),
        TagRestrictedResources: z
          .array(TagRestrictedResourceNameSchema)
          .max(10)
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/security-profiles/:InstanceId/:SecurityProfileId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), SecurityProfileId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
