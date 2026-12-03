import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  InvalidKeyIdSchema,
  GetParametersResultSchema,
  GetParametersRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameters',
  describeRoute({
    operationId: 'GetParameters',
    description:
      '<p>Get information about one or more parameters by specifying multiple parameter names.</p> <note> <p>To get information about a single parameter, you can use the <a>GetParameter</a> operation instead.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetParametersResultSchema) } },
      },
      '480': {
        description: 'InvalidKeyId',
        content: { 'application/json': { schema: resolver(InvalidKeyIdSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('AmazonSSM.GetParameters'),
    }),
  ),
  validator('json', GetParametersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
