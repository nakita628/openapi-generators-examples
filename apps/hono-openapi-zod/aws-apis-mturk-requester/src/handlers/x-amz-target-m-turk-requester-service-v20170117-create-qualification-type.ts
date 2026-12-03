import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServiceFaultSchema,
  RequestErrorSchema,
  CreateQualificationTypeResponseSchema,
  CreateQualificationTypeRequestSchema,
} from '../components'

export const xAmzTargetMTurkRequesterServiceV20170117CreateQualificationTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateQualificationType',
    describeRoute({
      operationId: 'CreateQualificationType',
      description:
        ' The <code>CreateQualificationType</code> operation creates a new Qualification type, which is represented by a <code>QualificationType</code> data structure. ',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateQualificationTypeResponseSchema) },
          },
        },
        '480': {
          description: 'ServiceFault',
          content: { 'application/json': { schema: resolver(ServiceFaultSchema) } },
        },
        '481': {
          description: 'RequestError',
          content: { 'application/json': { schema: resolver(RequestErrorSchema) } },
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
        'x-amz-target': z.literal('MTurkRequesterServiceV20170117.CreateQualificationType'),
      }),
    ),
    validator('json', CreateQualificationTypeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
