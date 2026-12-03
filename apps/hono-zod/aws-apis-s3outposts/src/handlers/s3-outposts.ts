import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const s3OutpostsHandler = new Hono()
  .post(
    '/S3Outposts/CreateEndpoint',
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
        OutpostId: z
          .string()
          .regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)
          .meta({ description: 'The ID of the Outposts. ' }),
        SubnetId: z
          .string()
          .regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)
          .meta({
            description:
              'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
          }),
        SecurityGroupId: z
          .string()
          .regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)
          .meta({ description: 'The ID of the security group to use with the endpoint.' }),
        AccessType: z
          .enum(['Private', 'CustomerOwnedIp'])
          .meta({
            description:
              '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
          })
          .exactOptional(),
        CustomerOwnedIpv4Pool: z
          .string()
          .regex(/^ipv4pool-coip-([0-9a-f]{17})$/)
          .meta({
            description:
              'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/S3Outposts/DeleteEndpoint#endpointId&outpostId',
    sValidator(
      'query',
      z.object({
        endpointId: z.string().regex(/^[a-zA-Z0-9]{19}$/),
        outpostId: z.string().regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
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
  .get(
    '/S3Outposts/ListEndpoints',
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
  .get(
    '/S3Outposts/ListOutpostsWithS3',
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
  .get(
    '/S3Outposts/ListSharedEndpoints#outpostId',
    sValidator(
      'query',
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        outpostId: z.string().regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
