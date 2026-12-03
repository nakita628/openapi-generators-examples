import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.DeleteParameter'),
    }),
  ),
  validator('json', DeleteParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
