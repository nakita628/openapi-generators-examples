import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const actionModifyVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=ModifyVerifiedAccessTrustProvider',
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      type({ Action: "'ModifyVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }),
    ),
    sValidator(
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
