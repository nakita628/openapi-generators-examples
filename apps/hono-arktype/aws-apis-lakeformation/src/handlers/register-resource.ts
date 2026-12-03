import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const registerResourceHandler = new Hono().post(
  '/RegisterResource',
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
        'The Amazon Resource Name (ARN) of the resource that you want to register.',
      ),
      'UseServiceLinkedRole?': type('boolean').describe(
        '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
      ),
      'RoleArn?': type('string')
        .and(/arn:aws:iam::[0-9]*:role\/.*/)
        .describe('The identifier for the role that registers the resource.'),
      'WithFederation?': type('boolean').describe(
        'Whether or not the resource is a federated resource.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
