import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeWorldTemplateResponseSchema,
} from '../components'

export const describeWorldTemplateHandler = new Hono().post(
  '/describeWorldTemplate',
  describeRoute({
    operationId: 'DescribeWorldTemplate',
    description: 'Describes a world template.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeWorldTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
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
    v.object({
      template: v.pipe(
        v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
        v.description('The Amazon Resource Name (arn) of the world template you want to describe.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
