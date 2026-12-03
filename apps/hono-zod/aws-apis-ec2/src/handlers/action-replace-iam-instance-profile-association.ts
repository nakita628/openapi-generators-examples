import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StringSchema } from '../components'

export const actionReplaceIamInstanceProfileAssociationHandler = new Hono()
  .get(
    '/#Action=ReplaceIamInstanceProfileAssociation',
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
        AssociationId: z.string(),
        Action: z.literal('ReplaceIamInstanceProfileAssociation'),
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
    '/#Action=ReplaceIamInstanceProfileAssociation',
    sValidator(
      'query',
      z.object({
        Action: z.literal('ReplaceIamInstanceProfileAssociation'),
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
