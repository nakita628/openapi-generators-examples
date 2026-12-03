import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserSchema } from '../components'

export const usersHandler = new Hono().post(
  '/users',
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
      datasetArn: z
        .string()
        .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .max(256)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
        }),
      users: z.array(UserSchema).min(1).max(10).meta({ description: 'A list of user data.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
