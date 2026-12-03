import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const updateResourceHandler = new Hono().post(
  '/UpdateResource',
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
  sValidator(
    'json',
    type({
      RoleArn: type('string')
        .and(/arn:aws:iam::[0-9]*:role\/.*/)
        .describe('The new role to use for the given resource registered in Lake Formation.'),
      ResourceArn: type('string').describe('The resource ARN.'),
      'WithFederation?': type('boolean').describe(
        'Whether or not the resource is a federated resource.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
