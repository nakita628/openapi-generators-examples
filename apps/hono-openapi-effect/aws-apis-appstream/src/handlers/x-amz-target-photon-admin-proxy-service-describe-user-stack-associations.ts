import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeUserStackAssociationsResultSchema),
              ),
            },
          },
        },
        '480': {
          description: 'InvalidParameterCombinationException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal('PhotonAdminProxyService.DescribeUserStackAssociations'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeUserStackAssociationsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
