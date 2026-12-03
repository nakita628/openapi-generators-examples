import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  KMSRequestFailedExceptionSchema,
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  Ec2RequestFailedExceptionSchema,
  ClusterLimitExceededExceptionSchema,
  UpdateJobResultSchema,
  UpdateJobRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
  describeRoute({
    operationId: 'UpdateJob',
    description:
      "While a job's <code>JobState</code> value is <code>New</code>, you can update some of the information associated with a job. Once the job changes to a different job state, usually within 60 minutes of the job being created, this action is no longer available.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateJobResultSchema) } },
      },
      '480': {
        description: 'InvalidResourceException',
        content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
      },
      '481': {
        description: 'InvalidJobStateException',
        content: { 'application/json': { schema: resolver(InvalidJobStateExceptionSchema) } },
      },
      '482': {
        description: 'KMSRequestFailedException',
        content: { 'application/json': { schema: resolver(KMSRequestFailedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidInputCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidInputCombinationExceptionSchema) },
        },
      },
      '484': {
        description: 'ClusterLimitExceededException',
        content: { 'application/json': { schema: resolver(ClusterLimitExceededExceptionSchema) } },
      },
      '485': {
        description: 'Ec2RequestFailedException',
        content: { 'application/json': { schema: resolver(Ec2RequestFailedExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AWSIESnowballJobManagementService.UpdateJob'",
    }),
  ),
  validator('json', UpdateJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
