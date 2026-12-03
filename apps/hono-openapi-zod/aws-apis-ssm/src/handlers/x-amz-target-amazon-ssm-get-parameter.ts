import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  ParameterNotFoundSchema,
  GetParameterResultSchema,
  GetParameterRequestSchema,
  InvalidKeyIdSchema,
  ParameterVersionNotFoundSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetParameterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameter',
  describeRoute({
    operationId: 'GetParameter',
    description:
      '<p>Get information about a single parameter by specifying the parameter name.</p> <note> <p>To get information about more than one parameter at a time, use the <a>GetParameters</a> operation.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetParameterResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidKeyId',
        content: { 'application/json': { schema: resolver(InvalidKeyIdSchema) } },
      },
      '482': {
        description: 'ParameterNotFound',
        content: { 'application/json': { schema: resolver(ParameterNotFoundSchema) } },
      },
      '483': {
        description: 'ParameterVersionNotFound',
        content: { 'application/json': { schema: resolver(ParameterVersionNotFoundSchema) } },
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
      'x-amz-target': z.literal('AmazonSSM.GetParameter'),
    }),
  ),
  validator('json', GetParameterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
