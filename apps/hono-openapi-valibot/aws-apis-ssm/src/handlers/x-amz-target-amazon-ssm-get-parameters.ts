import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonSSM.GetParameters'),
    }),
  ),
  validator('json', GetParametersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
