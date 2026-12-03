import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  DuplicateInstanceIdSchema,
  InvalidParametersSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  UnsupportedPlatformTypeSchema,
  MaxDocumentSizeExceededSchema,
  SendCommandResultSchema,
  SendCommandRequestSchema,
  InvalidOutputFolderSchema,
  InvalidRoleSchema,
  InvalidNotificationConfigSchema,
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

export const xAmzTargetAmazonSsmSendCommandHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.SendCommand',
  describeRoute({
    operationId: 'SendCommand',
    description: 'Runs commands on one or more managed nodes.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SendCommandResultSchema)) },
        },
      },
      '480': {
        description: 'DuplicateInstanceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DuplicateInstanceIdSchema)) },
        },
      },
      '481': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '482': {
        description: 'InvalidInstanceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInstanceIdSchema)) },
        },
      },
      '483': {
        description: 'InvalidDocument',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidDocumentSchema)) },
        },
      },
      '484': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidOutputFolder',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidOutputFolderSchema)) },
        },
      },
      '486': {
        description: 'InvalidParameters',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidParametersSchema)) },
        },
      },
      '487': {
        description: 'UnsupportedPlatformType',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedPlatformTypeSchema)),
          },
        },
      },
      '488': {
        description: 'MaxDocumentSizeExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MaxDocumentSizeExceededSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidRole',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidRoleSchema)) },
        },
      },
      '490': {
        description: 'InvalidNotificationConfig',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNotificationConfigSchema)),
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
        'x-amz-target': Type.Literal('AmazonSSM.SendCommand'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(SendCommandRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
