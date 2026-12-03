import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          identityType: v.picklist(['USER', 'GROUP', 'IAM']),
          identityId: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
          resourceType: v.picklist(['PORTAL', 'PROJECT']),
          resourceId: v.pipe(
            v.string(),
            v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
            v.codePoints(36),
          ),
          iamArn: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1600)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access-policies',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accessPolicyIdentity: v.pipe(
          v.partial(
            v.object({
              user: v.intersect([
                UserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
              ]),
              group: v.intersect([
                GroupIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
              ]),
              iamUser: v.intersect([
                IAMUserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM user identity.')),
              ]),
              iamRole: v.intersect([
                IAMRoleIdentitySchema,
                v.pipe(v.any(), v.description('An IAM role identity.')),
              ]),
            }),
          ),
          v.description(
            '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          ),
        ),
        accessPolicyResource: v.pipe(
          v.partial(
            v.object({
              portal: v.intersect([
                PortalResourceSchema,
                v.pipe(v.any(), v.description('A portal resource.')),
              ]),
              project: v.intersect([
                ProjectResourceSchema,
                v.pipe(v.any(), v.description('A project resource.')),
              ]),
            }),
          ),
          v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
        ),
        accessPolicyPermission: v.pipe(
          v.picklist(['ADMINISTRATOR', 'VIEWER']),
          v.description(
            'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access-policies/:accessPolicyId',
    sValidator(
      'param',
      v.object({
        accessPolicyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/access-policies/:accessPolicyId',
    sValidator(
      'param',
      v.object({
        accessPolicyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        accessPolicyIdentity: v.pipe(
          v.partial(
            v.object({
              user: v.intersect([
                UserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center user identity.')),
              ]),
              group: v.intersect([
                GroupIdentitySchema,
                v.pipe(v.any(), v.description('An IAM Identity Center group identity.')),
              ]),
              iamUser: v.intersect([
                IAMUserIdentitySchema,
                v.pipe(v.any(), v.description('An IAM user identity.')),
              ]),
              iamRole: v.intersect([
                IAMRoleIdentitySchema,
                v.pipe(v.any(), v.description('An IAM role identity.')),
              ]),
            }),
          ),
          v.description(
            '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          ),
        ),
        accessPolicyResource: v.pipe(
          v.partial(
            v.object({
              portal: v.intersect([
                PortalResourceSchema,
                v.pipe(v.any(), v.description('A portal resource.')),
              ]),
              project: v.intersect([
                ProjectResourceSchema,
                v.pipe(v.any(), v.description('A project resource.')),
              ]),
            }),
          ),
          v.description('Contains an IoT SiteWise Monitor resource ID for a portal or project.'),
        ),
        accessPolicyPermission: v.pipe(
          v.picklist(['ADMINISTRATOR', 'VIEWER']),
          v.description(
            'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access-policies/:accessPolicyId',
    sValidator(
      'param',
      v.object({
        accessPolicyId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.string(),
            v.regex(/\S{36,64}/),
            v.minCodePoints(36),
            v.maxCodePoints(64),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
