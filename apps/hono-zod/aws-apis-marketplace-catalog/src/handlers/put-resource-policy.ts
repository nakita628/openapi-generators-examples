import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const putResourcePolicyHandler = new Hono().post(
  '/PutResourcePolicy',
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
        .regex(
          /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
        )
        .min(1)
        .max(255)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Entity resource you want to associate with a resource policy. ',
        }),
      Policy: z
        .string()
        .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]+$/)
        .min(1)
        .max(10240)
        .meta({ description: 'The policy document to set; formatted in JSON.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
