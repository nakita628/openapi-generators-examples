import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const updateResourceHandler = new Hono().post(
  '/UpdateResource',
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
      RoleArn: z
        .string()
        .regex(/arn:aws:iam::[0-9]*:role\/.*/)
        .meta({
          description: 'The new role to use for the given resource registered in Lake Formation.',
        }),
      ResourceArn: z.string().meta({ description: 'The resource ARN.' }),
      WithFederation: z
        .boolean()
        .meta({ description: 'Whether or not the resource is a federated resource.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
