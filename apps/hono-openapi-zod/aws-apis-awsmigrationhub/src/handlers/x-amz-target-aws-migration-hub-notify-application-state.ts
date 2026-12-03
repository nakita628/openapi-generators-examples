import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  DryRunOperationSchema,
  UnauthorizedOperationSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  HomeRegionNotSetExceptionSchema,
  PolicyErrorExceptionSchema,
  NotifyApplicationStateResultSchema,
  NotifyApplicationStateRequestSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubNotifyApplicationStateHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHub.NotifyApplicationState',
  describeRoute({
    operationId: 'NotifyApplicationState',
    description:
      'Sets the migration state of an application. For a given application identified by the value passed to <code>ApplicationId</code>, its status is set or updated by passing one of three values to <code>Status</code>: <code>NOT_STARTED | IN_PROGRESS | COMPLETED</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(NotifyApplicationStateResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'DryRunOperation',
        content: { 'application/json': { schema: resolver(DryRunOperationSchema) } },
      },
      '485': {
        description: 'UnauthorizedOperation',
        content: { 'application/json': { schema: resolver(UnauthorizedOperationSchema) } },
      },
      '486': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '487': {
        description: 'PolicyErrorException',
        content: { 'application/json': { schema: resolver(PolicyErrorExceptionSchema) } },
      },
      '488': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '489': {
        description: 'HomeRegionNotSetException',
        content: { 'application/json': { schema: resolver(HomeRegionNotSetExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSMigrationHub.NotifyApplicationState'),
    }),
  ),
  validator('json', NotifyApplicationStateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
