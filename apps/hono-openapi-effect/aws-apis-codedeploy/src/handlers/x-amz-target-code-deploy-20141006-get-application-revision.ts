import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  RevisionRequiredExceptionSchema,
  InvalidRevisionExceptionSchema,
  RevisionDoesNotExistExceptionSchema,
  GetApplicationRevisionOutputSchema,
  GetApplicationRevisionInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetApplicationRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetApplicationRevision',
  describeRoute({
    operationId: 'GetApplicationRevision',
    description: 'Gets information about an application revision.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetApplicationRevisionOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RevisionDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevisionDoesNotExistExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RevisionRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevisionRequiredExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidRevisionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRevisionExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.GetApplicationRevision'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetApplicationRevisionInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
