import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  GetSamplingTargetsResultSchema,
  SamplingStatisticsDocumentSchema,
} from '../components'

export const samplingTargetsHandler = new Hono().post(
  '/SamplingTargets',
  describeRoute({
    operationId: 'GetSamplingTargets',
    description:
      'Requests a sampling quota for rules that the service is using to sample requests. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSamplingTargetsResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      SamplingStatisticsDocuments: z
        .array(SamplingStatisticsDocumentSchema)
        .max(25)
        .meta({
          description: 'Information about rules that the service is using to sample requests.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
