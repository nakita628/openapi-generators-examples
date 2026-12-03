import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AttachVerifiedAccessTrustProviderResultSchema } from '../components'

export const actionAttachVerifiedAccessTrustProviderHandler = new Hono()
  .get(
    '/#Action=AttachVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'GET_AttachVerifiedAccessTrustProvider',
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AttachVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        VerifiedAccessInstanceId: 'string',
        VerifiedAccessTrustProviderId: 'string',
        'ClientToken?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'AttachVerifiedAccessTrustProvider'",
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
    '/#Action=AttachVerifiedAccessTrustProvider',
    describeRoute({
      operationId: 'POST_AttachVerifiedAccessTrustProvider',
      description:
        'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(AttachVerifiedAccessTrustProviderResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'AttachVerifiedAccessTrustProvider'", Version: "'2016-11-15'" }),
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
