import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resourceHandler = new Hono().post(
  '/resource/scan',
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
      analyzerArn: type('string')
        .and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)
        .describe(
          'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
        ),
      resourceArn: type('string')
        .and(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)
        .describe('The ARN of the resource to scan.'),
      'resourceOwnerAccount?': type('string').describe(
        'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
