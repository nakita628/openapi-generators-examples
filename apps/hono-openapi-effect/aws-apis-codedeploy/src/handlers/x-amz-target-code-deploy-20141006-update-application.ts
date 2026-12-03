import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  ApplicationAlreadyExistsExceptionSchema,
  UpdateApplicationInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006UpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UpdateApplication',
  describeRoute({
    operationId: 'UpdateApplication',
    description: 'Changes the name of an application.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApplicationAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.UpdateApplication'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateApplicationInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
