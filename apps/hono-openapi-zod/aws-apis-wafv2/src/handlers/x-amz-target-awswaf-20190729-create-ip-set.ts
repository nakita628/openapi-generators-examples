import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  CreateIPSetResponseSchema,
  CreateIPSetRequestSchema,
  WAFDuplicateItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
} from '../components'

export const xAmzTargetAwswaf20190729CreateIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
  describeRoute({
    operationId: 'CreateIPSet',
    description:
      "Creates an <a>IPSet</a>, which you use to identify web requests that originate from specific IP addresses or ranges of IP addresses. For example, if you're receiving a lot of requests from a ranges of IP addresses, you can configure WAF to block them using an IPSet that lists those IP addresses. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateIPSetResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFDuplicateItemException',
        content: { 'application/json': { schema: resolver(WAFDuplicateItemExceptionSchema) } },
      },
      '483': {
        description: 'WAFOptimisticLockException',
        content: { 'application/json': { schema: resolver(WAFOptimisticLockExceptionSchema) } },
      },
      '484': {
        description: 'WAFLimitsExceededException',
        content: { 'application/json': { schema: resolver(WAFLimitsExceededExceptionSchema) } },
      },
      '485': {
        description: 'WAFTagOperationException',
        content: { 'application/json': { schema: resolver(WAFTagOperationExceptionSchema) } },
      },
      '486': {
        description: 'WAFTagOperationInternalErrorException',
        content: {
          'application/json': { schema: resolver(WAFTagOperationInternalErrorExceptionSchema) },
        },
      },
      '487': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AWSWAF_20190729.CreateIPSet'),
    }),
  ),
  validator('json', CreateIPSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
