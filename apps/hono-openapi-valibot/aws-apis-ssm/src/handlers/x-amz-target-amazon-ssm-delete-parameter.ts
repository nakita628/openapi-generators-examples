import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DeleteParameterResultSchema,
  DeleteParameterRequestSchema,
  ParameterNotFoundSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteParameter',
  describeRoute({
    operationId: 'DeleteParameter',
    description:
      'Delete a parameter from the system. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteParameterResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'ParameterNotFound',
        content: { 'application/json': { schema: resolver(ParameterNotFoundSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.DeleteParameter'),
    }),
  ),
  validator('json', DeleteParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
