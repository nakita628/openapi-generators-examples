import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ArgumentExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  DeleteTestGridProjectResultSchema,
  DeleteTestGridProjectRequestSchema,
  CannotDeleteExceptionSchema,
} from '../components'

export const xAmzTargetDeviceFarm20150623DeleteTestGridProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteTestGridProject',
  describeRoute({
    operationId: 'DeleteTestGridProject',
    description:
      '<p> Deletes a Selenium testing project and all content generated under it. </p> <important> <p>You cannot undo this operation.</p> </important> <note> <p>You cannot delete a project if it has active sessions.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTestGridProjectResultSchema) } },
      },
      '480': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ArgumentException',
        content: { 'application/json': { schema: resolver(ArgumentExceptionSchema) } },
      },
      '482': {
        description: 'CannotDeleteException',
        content: { 'application/json': { schema: resolver(CannotDeleteExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': "'DeviceFarm_20150623.DeleteTestGridProject'",
    }),
  ),
  validator('json', DeleteTestGridProjectRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
