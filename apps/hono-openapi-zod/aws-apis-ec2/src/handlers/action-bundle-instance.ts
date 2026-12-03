import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BundleInstanceResultSchema, S3StorageSchema } from '../components'

export const actionBundleInstanceHandler = new Hono()
  .get(
    '/#Action=BundleInstance',
    describeRoute({
      operationId: 'GET_BundleInstance',
      description:
        '<p>Bundles an Amazon instance store-backed Windows instance.</p> <p>During bundling, only the root device volume (C:\\) is bundled. Data on other instance store volumes is not preserved.</p> <note> <p>This action is not applicable for Linux/Unix instances or Windows instances that are backed by Amazon EBS.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(BundleInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        InstanceId: z.string(),
        Storage: z
          .object({
            S3: z
              .intersection(
                S3StorageSchema,
                z.any().meta({ description: 'An Amazon S3 storage location.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes the storage location for an instance store-backed AMI.',
          }),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('BundleInstance'),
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
    '/#Action=BundleInstance',
    describeRoute({
      operationId: 'POST_BundleInstance',
      description:
        '<p>Bundles an Amazon instance store-backed Windows instance.</p> <p>During bundling, only the root device volume (C:\\) is bundled. Data on other instance store volumes is not preserved.</p> <note> <p>This action is not applicable for Linux/Unix instances or Windows instances that are backed by Amazon EBS.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(BundleInstanceResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('BundleInstance'), Version: z.literal('2016-11-15') }),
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
