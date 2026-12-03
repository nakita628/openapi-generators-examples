import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListCertificateAuthoritiesResponseSchema,
  ListCertificateAuthoritiesRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetAcmPrivateCaListCertificateAuthoritiesHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.ListCertificateAuthorities',
  describeRoute({
    operationId: 'ListCertificateAuthorities',
    description:
      'Lists the private certificate authorities that you created by using the <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_CreateCertificateAuthority.html">CreateCertificateAuthority</a> action.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListCertificateAuthoritiesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'ACMPrivateCA.ListCertificateAuthorities'",
    }),
  ),
  validator('json', ListCertificateAuthoritiesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
