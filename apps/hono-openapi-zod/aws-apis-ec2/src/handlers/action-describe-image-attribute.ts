import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ImageAttributeSchema } from '../components'

export const actionDescribeImageAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeImageAttribute',
    describeRoute({
      operationId: 'GET_DescribeImageAttribute',
      description:
        'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImageAttributeSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Attribute: z.enum([
          'description',
          'kernel',
          'ramdisk',
          'launchPermission',
          'productCodes',
          'blockDeviceMapping',
          'sriovNetSupport',
          'bootMode',
          'tpmSupport',
          'uefiData',
          'lastLaunchedTime',
          'imdsSupport',
        ]),
        ImageId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DescribeImageAttribute'),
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
    '/#Action=DescribeImageAttribute',
    describeRoute({
      operationId: 'POST_DescribeImageAttribute',
      description:
        'Describes the specified attribute of the specified AMI. You can specify only one attribute at a time.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ImageAttributeSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeImageAttribute'), Version: z.literal('2016-11-15') }),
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
