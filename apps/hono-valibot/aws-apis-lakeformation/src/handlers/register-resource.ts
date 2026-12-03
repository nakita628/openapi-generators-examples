import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const registerResourceHandler = new Hono().post(
  '/RegisterResource',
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
      ResourceArn: v.pipe(
        v.string(),
        v.description('The Amazon Resource Name (ARN) of the resource that you want to register.'),
      ),
      UseServiceLinkedRole: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
          ),
        ),
      ),
      RoleArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/arn:aws:iam::[0-9]*:role\/.*/)),
          v.description('The identifier for the role that registers the resource.'),
        ),
      ),
      WithFederation: v.optional(
        v.pipe(v.boolean(), v.description('Whether or not the resource is a federated resource.')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
