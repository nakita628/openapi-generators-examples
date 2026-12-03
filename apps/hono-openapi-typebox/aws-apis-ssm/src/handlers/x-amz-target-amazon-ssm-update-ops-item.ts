import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemAlreadyExistsExceptionSchema,
  OpsItemAccessDeniedExceptionSchema,
  UpdateOpsItemResponseSchema,
  UpdateOpsItemRequestSchema,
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

export const xAmzTargetAmazonSsmUpdateOpsItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateOpsItem',
  describeRoute({
    operationId: 'UpdateOpsItem',
    description:
      '<p>Edit or change an OpsItem. You must have permission in Identity and Access Management (IAM) to update an OpsItem. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter-setup.html">Set up OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Operations engineers and IT professionals use Amazon Web Services Systems Manager OpsCenter to view, investigate, and remediate operational issues impacting the performance and health of their Amazon Web Services resources. For more information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/OpsCenter.html">OpsCenter</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateOpsItemResponseSchema)) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'OpsItemNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OpsItemAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OpsItemLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemLimitExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'OpsItemInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemInvalidParameterExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'OpsItemAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OpsItemAccessDeniedExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonSSM.UpdateOpsItem'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateOpsItemRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
