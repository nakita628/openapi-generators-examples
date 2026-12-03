import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSIESnowballJobManagementService.ListServiceVersions'",
      }),
    ),
    validator('json', ListServiceVersionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
