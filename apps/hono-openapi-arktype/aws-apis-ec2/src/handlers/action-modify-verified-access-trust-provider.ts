import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StringSchema, ModifyVerifiedAccessTrustProviderResultSchema } from '../components'

export const actionModifyVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'GET_ModifyVerifiedAccessTrustProvider',
      description:
        'Modifies the configuration of the specified Amazon Web Services Verified Access trust provider.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessTrustProviderId: 'string',
        'OidcOptions?': type({
          'Scope?': type(StringSchema).and(
            type('unknown').describe(
              "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
            ),
          ),
        }).describe(
          'OpenID Connect options for an <code>oidc</code>-type, user-identity based trust provider.',
        ),
        'Description?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ClientToken?': 'string',
        Action: "'ModifyVerifiedAccessTrustProvider'",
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
    '/#Action=ModifyVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'POST_ModifyVerifiedAccessTrustProvider',
      description:
        'Modifies the configuration of the specified Amazon Web Services Verified Access trust provider.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(ModifyVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ModifyVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }),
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
