import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShield_20160616.DisassociateDRTRole'",
    }),
  ),
  validator('json', DisassociateDRTRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
