import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const actionAssociateIamInstanceProfileHandler = new Hono()
  .get(
    '/#Action=AssociateIamInstanceProfile',
    sValidator(
      'query',
      z.object({
        IamInstanceProfile: z
          .object({
            Arn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) of the instance profile.' }),
              )
              .exactOptional(),
            Name: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The name of the instance profile.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes an IAM instance profile.' }),
        InstanceId: z.string(),
        Action: z.literal('AssociateIamInstanceProfile'),
        Version: z.literal('2016-11-15'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AssociateIamInstanceProfile',
    sValidator(
      'query',
      z.object({
        Action: z.literal('AssociateIamInstanceProfile'),
        Version: z.literal('2016-11-15'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
