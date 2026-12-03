import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDescribeTypeHandler = new Hono()
  .get(
    '/#Action=DescribeType',
    sValidator(
      'query',
      z.object({
        Type: z.enum(['RESOURCE', 'MODULE', 'HOOK']).exactOptional(),
        TypeName: z
          .string()
          .regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .min(10)
          .max(204)
          .exactOptional(),
        Arn: z
          .string()
          .regex(
            /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
          )
          .max(1024)
          .exactOptional(),
        VersionId: z
          .string()
          .regex(/[A-Za-z0-9-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        PublisherId: z
          .string()
          .regex(/[0-9a-zA-Z]{12,40}/)
          .min(1)
          .max(40)
          .exactOptional(),
        PublicVersionNumber: z
          .string()
          .regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
          .min(5)
          .exactOptional(),
        Action: z.literal('DescribeType'),
        Version: z.literal('2010-05-15'),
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
    '/#Action=DescribeType',
    sValidator(
      'query',
      z.object({ Action: z.literal('DescribeType'), Version: z.literal('2010-05-15') }),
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
