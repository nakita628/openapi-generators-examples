import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidOperationExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  LimitExceededExceptionSchema,
  PutAppsListResponseSchema,
  PutAppsListRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101PutAppsListHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.PutAppsList',
  describeRoute({
    operationId: 'PutAppsList',
    description: 'Creates an Firewall Manager applications list.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutAppsListResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSFMS_20180101.PutAppsList'),
    }),
  ),
  validator('json', PutAppsListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
