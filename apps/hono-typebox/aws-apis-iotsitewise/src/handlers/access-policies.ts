import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        identityType: Type.Optional(
          Type.Union([Type.Literal('USER'), Type.Literal('GROUP'), Type.Literal('IAM')]),
        ),
        identityId: Type.Optional(Type.String({ pattern: '\\S+', minLength: 1, maxLength: 256 })),
        resourceType: Type.Optional(Type.Union([Type.Literal('PORTAL'), Type.Literal('PROJECT')])),
        resourceId: Type.Optional(
          Type.String({
            pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
            minLength: 36,
            maxLength: 36,
          }),
        ),
        iamArn: Type.Optional(Type.String({ pattern: '.*', minLength: 1, maxLength: 1600 })),
        nextToken: Type.Optional(
          Type.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
    '/access-policies',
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
        accessPolicyIdentity: Type.Object(
          {
            user: Type.Optional(
              Type.Intersect([
                UserIdentitySchema,
                Type.Any({ description: 'An IAM Identity Center user identity.' }),
              ]),
            ),
            group: Type.Optional(
              Type.Intersect([
                GroupIdentitySchema,
                Type.Any({ description: 'An IAM Identity Center group identity.' }),
              ]),
            ),
            iamUser: Type.Optional(
              Type.Intersect([
                IAMUserIdentitySchema,
                Type.Any({ description: 'An IAM user identity.' }),
              ]),
            ),
            iamRole: Type.Optional(
              Type.Intersect([
                IAMRoleIdentitySchema,
                Type.Any({ description: 'An IAM role identity.' }),
              ]),
            ),
          },
          {
            description:
              '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          },
        ),
        accessPolicyResource: Type.Object(
          {
            portal: Type.Optional(
              Type.Intersect([
                PortalResourceSchema,
                Type.Any({ description: 'A portal resource.' }),
              ]),
            ),
            project: Type.Optional(
              Type.Intersect([
                ProjectResourceSchema,
                Type.Any({ description: 'A project resource.' }),
              ]),
            ),
          },
          { description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.' },
        ),
        accessPolicyPermission: Type.Union(
          [Type.Literal('ADMINISTRATOR'), Type.Literal('VIEWER')],
          {
            description:
              'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          },
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '\\S{36,64}',
            minLength: 36,
            maxLength: 64,
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'A list of key-value pairs that contain metadata for the access policy. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/access-policies/:accessPolicyId',
    tbValidator(
      'param',
      Type.Object({
        accessPolicyId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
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
  .put(
    '/access-policies/:accessPolicyId',
    tbValidator(
      'param',
      Type.Object({
        accessPolicyId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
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
        accessPolicyIdentity: Type.Object(
          {
            user: Type.Optional(
              Type.Intersect([
                UserIdentitySchema,
                Type.Any({ description: 'An IAM Identity Center user identity.' }),
              ]),
            ),
            group: Type.Optional(
              Type.Intersect([
                GroupIdentitySchema,
                Type.Any({ description: 'An IAM Identity Center group identity.' }),
              ]),
            ),
            iamUser: Type.Optional(
              Type.Intersect([
                IAMUserIdentitySchema,
                Type.Any({ description: 'An IAM user identity.' }),
              ]),
            ),
            iamRole: Type.Optional(
              Type.Intersect([
                IAMRoleIdentitySchema,
                Type.Any({ description: 'An IAM role identity.' }),
              ]),
            ),
          },
          {
            description:
              '<p>Contains an identity that can access an IoT SiteWise Monitor resource.</p> <note> <p>Currently, you can\'t use Amazon Web Services APIs to retrieve IAM Identity Center identity IDs. You can find the IAM Identity Center identity IDs in the URL of user and group pages in the <a href="https://console.aws.amazon.com/singlesignon">IAM Identity Center console</a>.</p> </note>',
          },
        ),
        accessPolicyResource: Type.Object(
          {
            portal: Type.Optional(
              Type.Intersect([
                PortalResourceSchema,
                Type.Any({ description: 'A portal resource.' }),
              ]),
            ),
            project: Type.Optional(
              Type.Intersect([
                ProjectResourceSchema,
                Type.Any({ description: 'A project resource.' }),
              ]),
            ),
          },
          { description: 'Contains an IoT SiteWise Monitor resource ID for a portal or project.' },
        ),
        accessPolicyPermission: Type.Union(
          [Type.Literal('ADMINISTRATOR'), Type.Literal('VIEWER')],
          {
            description:
              'The permission level for this access policy. Note that a project <code>ADMINISTRATOR</code> is also known as a project owner.',
          },
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '\\S{36,64}',
            minLength: 36,
            maxLength: 64,
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access-policies/:accessPolicyId',
    tbValidator(
      'param',
      Type.Object({
        accessPolicyId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({ pattern: '\\S{36,64}', minLength: 36, maxLength: 64 }),
        ),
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
