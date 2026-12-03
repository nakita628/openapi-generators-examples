import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServiceErrorExceptionSchema,
  InvalidArgumentExceptionSchema,
  ListAcceleratorsResponseSchema,
  ListAcceleratorsRequestSchema,
  InvalidNextTokenExceptionSchema,
} from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListAcceleratorsHandler = new Hono().post(
  '/#X-Amz-Target=GlobalAccelerator_V20180706.ListAccelerators',
  describeRoute({
    operationId: 'ListAccelerators',
    description: 'List the accelerators for an Amazon Web Services account. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAcceleratorsResponseSchema) } },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListAccelerators'),
    }),
  ),
  validator('json', ListAcceleratorsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
