import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const registerResourceHandler = new Hono().post(
  '/RegisterResource',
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
    }),
  ),
  sValidator(
    'json',
    z.object({
      ResourceArn: z
        .string()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the resource that you want to register.',
        }),
      UseServiceLinkedRole: z
        .boolean()
        .meta({
          description:
            '<p>Designates an Identity and Access Management (IAM) service-linked role by registering this role with the Data Catalog. A service-linked role is a unique type of IAM role that is linked directly to Lake Formation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/service-linked-roles.html">Using Service-Linked Roles for Lake Formation</a>.</p>',
        })
        .exactOptional(),
      RoleArn: z
        .string()
        .regex(/arn:aws:iam::[0-9]*:role\/.*/)
        .meta({ description: 'The identifier for the role that registers the resource.' })
        .exactOptional(),
      WithFederation: z
        .boolean()
        .meta({ description: 'Whether or not the resource is a federated resource.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
