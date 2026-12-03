import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidResourceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListServiceVersionsResultSchema,
  ListServiceVersionsRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceListServiceVersionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    describeRoute({
      operationId: 'ListServiceVersions',
      description:
        'Lists all supported versions for Snow on-device services. Returns an array of <code>ServiceVersion</code> object containing the supported versions for a particular service.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListServiceVersionsResultSchema) } },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '481': {
          description: 'InvalidResourceException',
          content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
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
        'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListServiceVersions'),
      }),
    ),
    validator('json', ListServiceVersionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
