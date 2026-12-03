import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        TrustProviderType: "'user' | 'device'",
        'UserTrustProviderType?': "'iam-identity-center' | 'oidc'",
        'DeviceTrustProviderType?': "'jamf' | 'crowdstrike'",
        'OidcOptions?': type({
          'Issuer?': type(StringSchema).and(type('unknown').describe('The OIDC issuer.')),
          'AuthorizationEndpoint?': type(StringSchema).and(
            type('unknown').describe('The OIDC authorization endpoint.'),
          ),
          'TokenEndpoint?': type(StringSchema).and(
            type('unknown').describe('The OIDC token endpoint.'),
          ),
          'UserInfoEndpoint?': type(StringSchema).and(
            type('unknown').describe('The OIDC user info endpoint.'),
          ),
          'ClientId?': type(StringSchema).and(type('unknown').describe('The client identifier.')),
          'ClientSecret?': type(StringSchema).and(type('unknown').describe('The client secret.')),
          'Scope?': type(StringSchema).and(
            type('unknown').describe(
              "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
            ),
          ),
        }).describe('Options for an OIDC-based, user-identity type trust provider.'),
        'DeviceOptions?': type({
          'TenantId?': type(StringSchema).and(
            type('unknown').describe(
              'The ID of the tenant application with the device-identity provider.',
            ),
          ),
        }).describe('Options for a device-identity type trust provider.'),
        PolicyReferenceName: 'string',
        'Description?': 'string',
        'TagSpecification?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ResourceType?': type(ResourceTypeSchema).and(
                  type('unknown').describe('The type of resource to tag on creation.'),
                ),
                'Tags?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(TagSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('The tags to apply to the resource.')),
              }).describe(
                "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
              ),
            ).and('unknown'),
          ).array(),
        ),
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'CreateVerifiedAccessTrustProvider'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
      type({ Action: "'CreateVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
