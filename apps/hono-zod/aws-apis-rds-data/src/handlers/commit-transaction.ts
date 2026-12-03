import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commitTransactionHandler = new Hono().post(
  '/CommitTransaction',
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
      resourceArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
      secretArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description: 'The name or ARN of the secret that enables access to the DB cluster.',
        }),
      transactionId: z
        .string()
        .min(0)
        .max(192)
        .meta({ description: 'The identifier of the transaction to end and commit.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
