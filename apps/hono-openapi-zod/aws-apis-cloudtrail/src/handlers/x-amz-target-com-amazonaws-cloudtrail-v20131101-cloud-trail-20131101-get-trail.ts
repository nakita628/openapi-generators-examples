import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CloudTrailARNInvalidExceptionSchema,
  InvalidTrailNameExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  TrailNotFoundExceptionSchema,
  GetTrailResponseSchema,
  GetTrailRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrail',
    describeRoute({
      operationId: 'GetTrail',
      description: 'Returns settings information for a specified trail.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetTrailResponseSchema) } },
        },
        '480': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': { schema: resolver(CloudTrailARNInvalidExceptionSchema) },
          },
        },
        '481': {
          description: 'TrailNotFoundException',
          content: { 'application/json': { schema: resolver(TrailNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InvalidTrailNameException',
          content: { 'application/json': { schema: resolver(InvalidTrailNameExceptionSchema) } },
        },
        '483': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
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
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrail',
        ),
      }),
    ),
    validator('json', GetTrailRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
