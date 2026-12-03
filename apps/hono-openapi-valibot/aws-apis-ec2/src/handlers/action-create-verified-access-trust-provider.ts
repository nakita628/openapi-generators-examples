import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  TagSchema,
  CreateVerifiedAccessTrustProviderResultSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=CreateVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'GET_CreateVerifiedAccessTrustProvider',
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TrustProviderType: v.picklist(['user', 'device']),
        UserTrustProviderType: v.optional(v.picklist(['iam-identity-center', 'oidc'])),
        DeviceTrustProviderType: v.optional(v.picklist(['jamf', 'crowdstrike'])),
        OidcOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Issuer: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The OIDC issuer.')),
                ]),
                AuthorizationEndpoint: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The OIDC authorization endpoint.')),
                ]),
                TokenEndpoint: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The OIDC token endpoint.')),
                ]),
                UserInfoEndpoint: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The OIDC user info endpoint.')),
                ]),
                ClientId: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The client identifier.')),
                ]),
                ClientSecret: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The client secret.')),
                ]),
                Scope: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Options for an OIDC-based, user-identity type trust provider.'),
          ),
        ),
        DeviceOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TenantId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the tenant application with the device-identity provider.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Options for a device-identity type trust provider.'),
          ),
        ),
        PolicyReferenceName: v.string(),
        Description: v.optional(v.string()),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=CreateVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'POST_CreateVerifiedAccessTrustProvider',
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(CreateVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
