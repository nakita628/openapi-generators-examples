import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TrustProviderType: z.enum(['user', 'device']),
        UserTrustProviderType: z.enum(['iam-identity-center', 'oidc']).exactOptional(),
        DeviceTrustProviderType: z.enum(['jamf', 'crowdstrike']).exactOptional(),
        OidcOptions: z
          .object({
            Issuer: z
              .intersection(StringSchema, z.any().meta({ description: 'The OIDC issuer.' }))
              .exactOptional(),
            AuthorizationEndpoint: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The OIDC authorization endpoint.' }),
              )
              .exactOptional(),
            TokenEndpoint: z
              .intersection(StringSchema, z.any().meta({ description: 'The OIDC token endpoint.' }))
              .exactOptional(),
            UserInfoEndpoint: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The OIDC user info endpoint.' }),
              )
              .exactOptional(),
            ClientId: z
              .intersection(StringSchema, z.any().meta({ description: 'The client identifier.' }))
              .exactOptional(),
            ClientSecret: z
              .intersection(StringSchema, z.any().meta({ description: 'The client secret.' }))
              .exactOptional(),
            Scope: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options for an OIDC-based, user-identity type trust provider.' })
          .exactOptional(),
        DeviceOptions: z
          .object({
            TenantId: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ID of the tenant application with the device-identity provider.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Options for a device-identity type trust provider.' })
          .exactOptional(),
        PolicyReferenceName: z.string(),
        Description: z.string().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('CreateVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
      z.object({
        Action: z.literal('CreateVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
