import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DescribeApplicationFleetAssociationsResultSchema,
  DescribeApplicationFleetAssociationsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    describeRoute({
      operationId: 'DescribeApplicationFleetAssociations',
      description:
        'Retrieves a list that describes one or more application fleet associations. Either ApplicationArn or FleetName must be specified.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeApplicationFleetAssociationsResultSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
          },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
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
        'x-amz-target': v.literal('PhotonAdminProxyService.DescribeApplicationFleetAssociations'),
      }),
    ),
    validator('json', DescribeApplicationFleetAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
