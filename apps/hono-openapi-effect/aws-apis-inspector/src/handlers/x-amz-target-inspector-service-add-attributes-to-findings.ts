import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AddAttributesToFindingsResponseSchema,
  AddAttributesToFindingsRequestSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
} from '../components'

export const xAmzTargetInspectorServiceAddAttributesToFindingsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.AddAttributesToFindings',
  describeRoute({
    operationId: 'AddAttributesToFindings',
    description:
      'Assigns attributes (key and value pairs) to the findings that are specified by the ARNs of the findings.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AddAttributesToFindingsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'NoSuchEntityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ServiceTemporarilyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ServiceTemporarilyUnavailableExceptionSchema),
            ),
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
        'x-amz-target': Schema.Literal('InspectorService.AddAttributesToFindings'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AddAttributesToFindingsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
