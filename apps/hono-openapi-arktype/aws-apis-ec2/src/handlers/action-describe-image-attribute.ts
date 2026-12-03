import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        Attribute:
          "'description' | 'kernel' | 'ramdisk' | 'launchPermission' | 'productCodes' | 'blockDeviceMapping' | 'sriovNetSupport' | 'bootMode' | 'tpmSupport' | 'uefiData' | 'lastLaunchedTime' | 'imdsSupport'",
        ImageId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DescribeImageAttribute'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'DescribeImageAttribute'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
