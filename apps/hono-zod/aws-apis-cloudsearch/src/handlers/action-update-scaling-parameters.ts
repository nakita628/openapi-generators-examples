import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PartitionInstanceTypeSchema } from '../components'

export const actionUpdateScalingParametersHandler = new Hono()
  .get(
    '/#Action=UpdateScalingParameters',
    sValidator(
      'query',
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        ScalingParameters: z
          .object({
            DesiredInstanceType: z
              .intersection(
                PartitionInstanceTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The instance type that you want to preconfigure for your domain. For example, <code>search.m1.small</code>.',
                  }),
              )
              .exactOptional(),
            DesiredReplicationCount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The number of replicas you want to preconfigure for each index partition.',
                  }),
              )
              .exactOptional(),
            DesiredPartitionCount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The number of partitions you want to preconfigure for your domain. Only valid when you select <code>m2.2xlarge</code> as the desired instance type.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The desired instance type and desired number of replicas of each index partition.',
          }),
        Action: z.literal('UpdateScalingParameters'),
        Version: z.literal('2013-01-01'),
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
    '/#Action=UpdateScalingParameters',
    sValidator(
      'query',
      z.object({ Action: z.literal('UpdateScalingParameters'), Version: z.literal('2013-01-01') }),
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
