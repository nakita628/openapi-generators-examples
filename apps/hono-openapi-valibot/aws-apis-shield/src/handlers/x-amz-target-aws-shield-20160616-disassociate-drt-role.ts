import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DisassociateDRTRoleResponseSchema,
  DisassociateDRTRoleRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DisassociateDrtRoleHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
  describeRoute({
    operationId: 'DisassociateDRTRole',
    description:
      "Removes the Shield Response Team's (SRT) access to your Amazon Web Services account.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisassociateDRTRoleResponseSchema) } },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSShield_20160616.DisassociateDRTRole'),
    }),
  ),
  validator('json', DisassociateDRTRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
