import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  KMSRequestFailedExceptionSchema,
  InvalidResourceExceptionSchema,
  CreateClusterResultSchema,
  CreateClusterRequestSchema,
  InvalidInputCombinationExceptionSchema,
  Ec2RequestFailedExceptionSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
  describeRoute({
    operationId: 'CreateCluster',
    description:
      'Creates an empty cluster. Each cluster supports five nodes. You use the <a>CreateJob</a> action separately to create the jobs for each of these nodes. The cluster does not ship until these five node jobs have been created.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateClusterResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
      },
      '481': {
        description: 'KMSRequestFailedException',
        content: { 'application/json': { schema: resolver(KMSRequestFailedExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInputCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidInputCombinationExceptionSchema) },
        },
      },
      '483': {
        description: 'Ec2RequestFailedException',
        content: { 'application/json': { schema: resolver(Ec2RequestFailedExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateCluster'),
    }),
  ),
  validator('json', CreateClusterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
