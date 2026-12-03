import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  UnauthorizedExceptionSchema,
  TooManyRequestsExceptionSchema,
  BadRequestExceptionSchema,
  NotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  UpdateProjectResultSchema,
  AccountActionRequiredExceptionSchema,
} from '../components'

export const updateProjectIdHandler = new Hono().post(
  '/update#projectId',
  describeRoute({
    operationId: 'UpdateProject',
    description: ' Update an existing project. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateProjectResultSchema) } },
      },
      '480': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '481': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '482': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '483': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '484': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '485': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '486': {
        description: 'AccountActionRequiredException',
        content: { 'application/json': { schema: resolver(AccountActionRequiredExceptionSchema) } },
      },
      '487': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    v.object({ projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')) }),
  ),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(v.object({ contents: v.pipe(v.string(), v.description(' Binary file data. ')) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
