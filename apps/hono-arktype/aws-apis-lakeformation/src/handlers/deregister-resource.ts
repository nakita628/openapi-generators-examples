import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const deregisterResourceHandler = new Hono().post(
  '/DeregisterResource',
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
      ResourceArn: type('string').describe(
        'The Amazon Resource Name (ARN) of the resource that you want to deregister.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
