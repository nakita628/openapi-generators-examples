import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      SamplingStatisticsDocuments: v.pipe(
        v.pipe(v.array(SamplingStatisticsDocumentSchema), v.maxLength(25)),
        v.description('Information about rules that the service is using to sample requests.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
