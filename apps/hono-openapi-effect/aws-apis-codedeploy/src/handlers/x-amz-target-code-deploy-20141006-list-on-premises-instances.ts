import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidNextTokenExceptionSchema,
  ListOnPremisesInstancesOutputSchema,
  ListOnPremisesInstancesInputSchema,
  InvalidRegistrationStatusExceptionSchema,
  InvalidTagFilterExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListOnPremisesInstancesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListOnPremisesInstances',
  describeRoute({
    operationId: 'ListOnPremisesInstances',
    description:
      '<p>Gets a list of names for one or more on-premises instances.</p> <p>Unless otherwise specified, both registered and deregistered on-premises instance names are listed. To list only registered or deregistered on-premises instance names, use the registration status parameter.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListOnPremisesInstancesOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRegistrationStatusException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRegistrationStatusExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidTagFilterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTagFilterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.ListOnPremisesInstances'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListOnPremisesInstancesInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
