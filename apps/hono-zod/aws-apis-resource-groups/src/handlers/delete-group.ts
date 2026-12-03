import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteGroupHandler = new Hono().post(
  '/delete-group',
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
        .meta({
          description: "Deprecated - don't use this parameter. Use <code>Group</code> instead.",
        })
        .exactOptional(),
      Group: z
        .string()
        .regex(
          /(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\d{1}:[0-9]{12}:group\/)?[a-zA-Z0-9_\.-]{1,300}/,
        )
        .min(1)
        .max(1600)
        .meta({ description: 'The name or the ARN of the resource group to delete.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
