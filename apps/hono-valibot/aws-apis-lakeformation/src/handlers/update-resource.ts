import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const updateResourceHandler = new Hono().post(
  '/UpdateResource',
  sValidator(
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
  sValidator(
    'json',
    v.object({
      RoleArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
        v.description('The new role to use for the given resource registered in Lake Formation.'),
      ),
      ResourceArn: v.pipe(v.string(), v.description('The resource ARN.')),
      WithFederation: v.optional(
        v.pipe(v.boolean(), v.description('Whether or not the resource is a federated resource.')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
