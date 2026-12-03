import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeleteVerifiedAccessTrustProviderResultSchema } from '../components'

export const actionDeleteVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=DeleteVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'GET_DeleteVerifiedAccessTrustProvider',
      description: 'Delete an Amazon Web Services Verified Access trust provider.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessTrustProviderId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ClientToken?': 'string',
        Action: "'DeleteVerifiedAccessTrustProvider'",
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
    '/#Action=DeleteVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'POST_DeleteVerifiedAccessTrustProvider',
      description: 'Delete an Amazon Web Services Verified Access trust provider.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DeleteVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }),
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
