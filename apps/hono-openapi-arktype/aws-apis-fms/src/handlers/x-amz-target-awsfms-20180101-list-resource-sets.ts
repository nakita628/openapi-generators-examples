import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  InternalErrorExceptionSchema,
  ListResourceSetsResponseSchema,
  ListResourceSetsRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101ListResourceSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
  describeRoute({
    operationId: 'ListResourceSets',
    description: 'Returns an array of <code>ResourceSetSummary</code> objects.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListResourceSetsResponseSchema) } },
      },
      '480': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': "'AWSFMS_20180101.ListResourceSets'",
    }),
  ),
  validator('json', ListResourceSetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
