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
  DescribeProjectResultSchema,
} from '../components'

export const projectProjectIdHandler = new Hono().get(
  '/project#projectId',
  describeRoute({
    operationId: 'DescribeProject',
    description: ' Gets details about a project in AWS Mobile Hub. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeProjectResultSchema) } },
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
    },
  }),
  validator(
    'query',
    v.object({
      projectId: v.pipe(v.string(), v.description(' Unique project identifier. ')),
      syncFromResources: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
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
  (c) => { throw new Error('Not implemented') },
)
