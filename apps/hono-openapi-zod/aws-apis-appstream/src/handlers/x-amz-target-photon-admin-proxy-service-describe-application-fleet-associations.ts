import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('PhotonAdminProxyService.DescribeApplicationFleetAssociations'),
      }),
    ),
    validator('json', DescribeApplicationFleetAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
