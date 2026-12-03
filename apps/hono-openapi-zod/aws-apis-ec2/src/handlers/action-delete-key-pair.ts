import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const actionDeleteKeyPairHandler = new Hono()
  .get(
    '/#Action=DeleteKeyPair',
    describeRoute({
      operationId: 'GET_DeleteKeyPair',
      description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({
        KeyName: z.string().exactOptional(),
        KeyPairId: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DeleteKeyPair'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=DeleteKeyPair',
    describeRoute({
      operationId: 'POST_DeleteKeyPair',
      description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DeleteKeyPair'), Version: z.literal('2016-11-15') }),
    ),
    validator(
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
