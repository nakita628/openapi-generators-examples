import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const updateGroupHandler = new Hono().post(
  '/update-group',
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
      GroupName: z
        .string()
        .regex(/[a-zA-Z0-9_\.-]+/)
        .min(1)
        .max(300)
        .meta({ description: "Don't use this parameter. Use <code>Group</code> instead." })
        .exactOptional(),
      Group: z
        .string()
        .regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .min(1)
        .max(1600)
        .meta({ description: 'The name or the ARN of the resource group to modify.' })
        .exactOptional(),
      Description: z
        .string()
        .regex(/[\sa-zA-Z0-9_\.-]*/)
        .max(1024)
        .meta({
          description:
            'The new description that you want to update the resource group with. Descriptions can contain letters, numbers, hyphens, underscores, periods, and spaces.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
