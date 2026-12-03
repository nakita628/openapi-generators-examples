import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  DeleteParametersResultSchema,
  DeleteParametersRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteParameters',
  describeRoute({
    operationId: 'DeleteParameters',
    description:
      'Delete a list of parameters. After deleting a parameter, wait for at least 30 seconds to create a parameter with the same name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteParametersResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.DeleteParameters'),
    }),
  ),
  validator('json', DeleteParametersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
