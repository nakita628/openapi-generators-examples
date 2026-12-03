import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ResourceArnSchema } from '../components'

export const ungroupResourcesHandler = new Hono().post(
  '/ungroup-resources',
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
      Group: z
        .string()
        .regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .min(1)
        .max(1600)
        .meta({
          description:
            'The name or the ARN of the resource group from which to remove the resources.',
        }),
      ResourceArns: z
        .array(ResourceArnSchema)
        .min(1)
        .max(10)
        .meta({ description: 'The ARNs of the resources to be removed from the group.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
