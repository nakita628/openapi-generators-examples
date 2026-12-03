import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  InstanceNotRegisteredExceptionSchema,
  GetOnPremisesInstanceOutputSchema,
  GetOnPremisesInstanceInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetOnPremisesInstance',
  describeRoute({
    operationId: 'GetOnPremisesInstance',
    description: ' Gets information about an on-premises instance. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetOnPremisesInstanceOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InstanceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InstanceNotRegisteredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceNotRegisteredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.GetOnPremisesInstance'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetOnPremisesInstanceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
