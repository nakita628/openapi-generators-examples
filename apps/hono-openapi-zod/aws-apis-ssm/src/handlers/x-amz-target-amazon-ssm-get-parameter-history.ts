import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  ParameterNotFoundSchema,
  InvalidNextTokenSchema,
  InvalidKeyIdSchema,
  GetParameterHistoryResultSchema,
  GetParameterHistoryRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetParameterHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetParameterHistory',
  describeRoute({
    operationId: 'GetParameterHistory',
    description:
      '<p>Retrieves the history of all changes to a parameter.</p> <important> <p>If you change the KMS key alias for the KMS key used to encrypt a parameter, then you must also update the key alias the parameter uses to reference KMS. Otherwise, <code>GetParameterHistory</code> retrieves whatever the original key alias was referencing.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetParameterHistoryResultSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'ParameterNotFound',
        content: { 'application/json': { schema: resolver(ParameterNotFoundSchema) } },
      },
      '482': {
        description: 'InvalidNextToken',
        content: { 'application/json': { schema: resolver(InvalidNextTokenSchema) } },
      },
      '483': {
        description: 'InvalidKeyId',
        content: { 'application/json': { schema: resolver(InvalidKeyIdSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('AmazonSSM.GetParameterHistory'),
    }),
  ),
  validator('json', GetParameterHistoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
