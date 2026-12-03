import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  Ec2RequestFailedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListCompatibleImagesResultSchema,
  ListCompatibleImagesRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceListCompatibleImagesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    describeRoute({
      operationId: 'ListCompatibleImages',
      description:
        'This action returns a list of the different Amazon EC2 Amazon Machine Images (AMIs) that are owned by your Amazon Web Services accountthat would be supported for use on a Snow device. Currently, supported AMIs are based on the Amazon Linux-2, Ubuntu 20.04 LTS - Focal, or Ubuntu 22.04 LTS - Jammy images, available on the Amazon Web Services Marketplace. Ubuntu 16.04 LTS - Xenial (HVM) images are no longer supported in the Market, but still supported for use on devices through Amazon EC2 VM Import/Export and running locally in AMIs.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListCompatibleImagesResultSchema) } },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '481': {
          description: 'Ec2RequestFailedException',
          content: { 'application/json': { schema: resolver(Ec2RequestFailedExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSIESnowballJobManagementService.ListCompatibleImages'),
      }),
    ),
    validator('json', ListCompatibleImagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
