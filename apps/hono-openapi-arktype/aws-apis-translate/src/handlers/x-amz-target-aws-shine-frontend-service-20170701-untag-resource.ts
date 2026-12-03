import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagResourceResponseSchema,
  UntagResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsShineFrontendService20170701UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
  describeRoute({
    operationId: 'UntagResource',
    description:
      'Removes a specific tag associated with an Amazon Translate resource. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagResourceResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AWSShineFrontendService_20170701.UntagResource'",
    }),
  ),
  validator('json', UntagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
