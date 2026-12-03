import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterCombinationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DescribeUserStackAssociationsResultSchema,
  DescribeUserStackAssociationsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    describeRoute({
      operationId: 'DescribeUserStackAssociations',
      description:
        '<p>Retrieves a list that describes the UserStackAssociation objects. You must specify either or both of the following:</p> <ul> <li> <p>The stack name</p> </li> <li> <p>The user name (email address of the user associated with the stack) and the authentication type for the user</p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeUserStackAssociationsResultSchema) },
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
        'x-amz-target': z.literal('PhotonAdminProxyService.DescribeUserStackAssociations'),
      }),
    ),
    validator('json', DescribeUserStackAssociationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
