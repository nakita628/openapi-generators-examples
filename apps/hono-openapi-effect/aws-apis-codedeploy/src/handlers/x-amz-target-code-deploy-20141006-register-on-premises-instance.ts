import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InstanceNameRequiredExceptionSchema,
  InvalidInstanceNameExceptionSchema,
  RegisterOnPremisesInstanceInputSchema,
  InstanceNameAlreadyRegisteredExceptionSchema,
  IamArnRequiredExceptionSchema,
  IamSessionArnAlreadyRegisteredExceptionSchema,
  IamUserArnAlreadyRegisteredExceptionSchema,
  IamUserArnRequiredExceptionSchema,
  InvalidIamSessionArnExceptionSchema,
  InvalidIamUserArnExceptionSchema,
  MultipleIamArnsProvidedExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006RegisterOnPremisesInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RegisterOnPremisesInstance',
  describeRoute({
    operationId: 'RegisterOnPremisesInstance',
    description:
      '<p>Registers an on-premises instance.</p> <note> <p>Only one IAM ARN (an IAM session ARN or IAM user ARN) is supported in the request. You cannot use both.</p> </note>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InstanceNameAlreadyRegisteredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InstanceNameAlreadyRegisteredExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'IamArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IamArnRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'IamSessionArnAlreadyRegisteredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(IamSessionArnAlreadyRegisteredExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'IamUserArnAlreadyRegisteredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IamUserArnAlreadyRegisteredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InstanceNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InstanceNameRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'IamUserArnRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IamUserArnRequiredExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidInstanceNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInstanceNameExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidIamSessionArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidIamSessionArnExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidIamUserArnException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidIamUserArnExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'MultipleIamArnsProvidedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MultipleIamArnsProvidedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.RegisterOnPremisesInstance'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(RegisterOnPremisesInstanceInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
