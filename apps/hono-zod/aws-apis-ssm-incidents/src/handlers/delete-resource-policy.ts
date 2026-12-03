import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteResourcePolicyHandler = new Hono().post(
  '/deleteResourcePolicy',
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
      policyId: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: "The ID of the resource policy you're deleting." }),
      resourceArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the resource you're deleting the policy from.",
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
