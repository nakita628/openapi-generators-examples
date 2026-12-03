import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListIdentityProvidersRequestSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceListIdentityProvidersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.ListIdentityProviders',
    sValidator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSCognitoIdentityProviderService.ListIdentityProviders'),
      }),
    ),
    sValidator('json', ListIdentityProvidersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
