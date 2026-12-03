import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'NextToken?': 'string' })),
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
        'x-amz-target': "'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetQueryResults'",
      }),
    ),
    validator('json', GetQueryResultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
