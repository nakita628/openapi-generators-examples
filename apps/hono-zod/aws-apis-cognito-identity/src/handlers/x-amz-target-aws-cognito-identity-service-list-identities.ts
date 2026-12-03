import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListIdentitiesInputSchema } from '../components'

export const xAmzTargetAwsCognitoIdentityServiceListIdentitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentities',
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
      'x-amz-target': z.literal('AWSCognitoIdentityService.ListIdentities'),
    }),
  ),
  sValidator('json', ListIdentitiesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
