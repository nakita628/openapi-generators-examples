import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  AssessmentRunInProgressExceptionSchema,
  DeleteAssessmentTemplateRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetInspectorServiceDeleteAssessmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
  describeRoute({
    operationId: 'DeleteAssessmentTemplate',
    description:
      'Deletes the assessment template that is specified by the ARN of the assessment template.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'AssessmentRunInProgressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AssessmentRunInProgressExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '484': {
        description: 'NoSuchEntityException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NoSuchEntityExceptionSchema)) },
        },
      },
      '485': {
        description: 'ServiceTemporarilyUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceTemporarilyUnavailableExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('InspectorService.DeleteAssessmentTemplate'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteAssessmentTemplateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
