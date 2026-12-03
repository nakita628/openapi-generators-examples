import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidParameterCombinationExceptionSchema,
  DescribeSessionsResultSchema,
  DescribeSessionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeSessionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
  describeRoute({
    operationId: 'DescribeSessions',
    description:
      'Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeSessionsResultSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('PhotonAdminProxyService.DescribeSessions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeSessionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
