import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  QueryIdNotFoundExceptionSchema,
  InsufficientEncryptionPolicyExceptionSchema,
  GetQueryResultsResponseSchema,
  GetQueryResultsRequestSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResultsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetQueryResults',
    describeRoute({
      operationId: 'GetQueryResults',
      description:
        'Gets event data results of a query. You must specify the <code>QueryID</code> value returned by the <code>StartQuery</code> operation, and an ARN for <code>EventDataStore</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetQueryResultsResponseSchema) } },
        },
        '480': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': { schema: resolver(EventDataStoreARNInvalidExceptionSchema) },
          },
        },
        '481': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': { schema: resolver(EventDataStoreNotFoundExceptionSchema) },
          },
        },
        '482': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': { schema: resolver(InactiveEventDataStoreExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidMaxResultsException',
          content: { 'application/json': { schema: resolver(InvalidMaxResultsExceptionSchema) } },
        },
        '484': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '485': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '486': {
          description: 'QueryIdNotFoundException',
          content: { 'application/json': { schema: resolver(QueryIdNotFoundExceptionSchema) } },
        },
        '487': {
          description: 'InsufficientEncryptionPolicyException',
          content: {
            'application/json': { schema: resolver(InsufficientEncryptionPolicyExceptionSchema) },
          },
        },
        '488': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '489': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '490': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': { schema: resolver(NoManagementAccountSLRExistsExceptionSchema) },
          },
        },
      },
    }),
    validator('query', z.object({ NextToken: z.string().exactOptional() })),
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
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetQueryResults',
        ),
      }),
    ),
    validator('json', GetQueryResultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
