import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UserIdentitySchema,
  GroupIdentitySchema,
  IAMUserIdentitySchema,
  IAMRoleIdentitySchema,
  PortalResourceSchema,
  ProjectResourceSchema,
  TagValueSchema,
} from '../components'

export const accessPoliciesHandler = new Hono()
  .get(
    '/access-policies',
    sValidator(
      'query',
      z.object({
        identityType: z.enum(['USER', 'GROUP', 'IAM']).exactOptional(),
        identityId: z.string().regex(/\S+/).min(1).max(256).exactOptional(),
        resourceType: z.enum(['PORTAL', 'PROJECT']).exactOptional(),
        resourceId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36)
          .exactOptional(),
        iamArn: z.string().regex(/.*/).min(1).max(1600).exactOptional(),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
      }),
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
    '/access-policies',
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
        accessPolicyIdentity: z
          .object({
            user: z
              .intersection(
                UserIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center user identity.' }),
              )
              .exactOptional(),
            group: z
              .intersection(
                GroupIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center group identity.' }),
              )
              .exactOptional(),
            iamUser: z
              .intersection(
                IAMUserIdentitySchema,
                z.any().meta({ description: 'An IAM user identity.' }),
              )
              .exactOptional(),
            iamRole: z
              .intersection(
                IAMRoleIdentitySchema,
                z.any().meta({ description: 'An IAM role identity.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          }),
        accessPolicyResource: z
          .object({
            portal: z
              .intersection(
                PortalResourceSchema,
                z.any().meta({ description: 'A portal resource.' }),
              )
              .exactOptional(),
            project: z
              .intersection(
                ProjectResourceSchema,
                z.any().meta({ description: 'A project resource.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.',
          }),
        accessPolicyPermission: z
          .enum(['ADMINISTRATOR', 'VIEWER'])
          .meta({
            description:
              'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access-policies/:accessPolicyId',
    sValidator(
      'param',
      z.object({
        accessPolicyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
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
  .put(
    '/access-policies/:accessPolicyId',
    sValidator(
      'param',
      z.object({
        accessPolicyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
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
        accessPolicyIdentity: z
          .object({
            user: z
              .intersection(
                UserIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center user identity.' }),
              )
              .exactOptional(),
            group: z
              .intersection(
                GroupIdentitySchema,
                z.any().meta({ description: 'An IAM Identity Center group identity.' }),
              )
              .exactOptional(),
            iamUser: z
              .intersection(
                IAMUserIdentitySchema,
                z.any().meta({ description: 'An IAM user identity.' }),
              )
              .exactOptional(),
            iamRole: z
              .intersection(
                IAMRoleIdentitySchema,
                z.any().meta({ description: 'An IAM role identity.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          }),
        accessPolicyResource: z
          .object({
            portal: z
              .intersection(
                PortalResourceSchema,
                z.any().meta({ description: 'A portal resource.' }),
              )
              .exactOptional(),
            project: z
              .intersection(
                ProjectResourceSchema,
                z.any().meta({ description: 'A project resource.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.',
          }),
        accessPolicyPermission: z
          .enum(['ADMINISTRATOR', 'VIEWER'])
          .meta({
            description:
              'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          }),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access-policies/:accessPolicyId',
    sValidator(
      'param',
      z.object({
        accessPolicyId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    ),
    sValidator(
      'query',
      z.object({
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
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
