import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListEventDataStoresResponseSchema,
  ListEventDataStoresRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
    describeRoute({
      operationId: 'ListEventDataStores',
      description:
        'Returns information about all event data stores in the account, in the current region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListEventDataStoresResponseSchema) } },
        },
        '480': {
          description: 'InvalidMaxResultsException',
          content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '483': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListEventDataStores',
        ),
      }),
    ),
    validator('json', ListEventDataStoresRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
