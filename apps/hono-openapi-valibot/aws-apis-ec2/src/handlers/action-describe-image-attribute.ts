import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Attribute: v.picklist([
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
        ImageId: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DescribeImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('DescribeImageAttribute'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
