import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UnknownResourceFaultSchema,
  OperationNotPermittedFaultSchema,
  LimitExceededFaultSchema,
  TooManyTagsFaultSchema,
  TagResourceInputSchema,
} from '../components'

export const xAmzTargetSimpleWorkflowServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      '<p>Add a tag to a Amazon SWF domain.</p> <note> <p>Amazon SWF supports a maximum of 50 tags per resource.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'UnknownResourceFault',
        content: { 'application/json': { schema: resolver(UnknownResourceFaultSchema) } },
      },
      '481': {
        description: 'TooManyTagsFault',
        content: { 'application/json': { schema: resolver(TooManyTagsFaultSchema) } },
      },
      '482': {
        description: 'LimitExceededFault',
        content: { 'application/json': { schema: resolver(LimitExceededFaultSchema) } },
      },
      '483': {
        description: 'OperationNotPermittedFault',
        content: { 'application/json': { schema: resolver(OperationNotPermittedFaultSchema) } },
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
      'x-amz-target': z.literal('SimpleWorkflowService.TagResource'),
    }),
  ),
  validator('json', TagResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
