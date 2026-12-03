import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidNextTokenSchema,
  ListDocumentMetadataHistoryResponseSchema,
  ListDocumentMetadataHistoryRequestSchema,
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

export const xAmzTargetAmazonSsmListDocumentMetadataHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
  describeRoute({
    operationId: 'ListDocumentMetadataHistory',
    description:
      'Information about approval reviews for a version of a change template in Change Manager.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListDocumentMetadataHistoryResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidDocument',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidDocumentSchema)) },
        },
      },
      '482': {
        description: 'InvalidDocumentVersion',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDocumentVersionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextToken',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidNextTokenSchema)) },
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
        'x-amz-target': Type.Literal('AmazonSSM.ListDocumentMetadataHistory'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListDocumentMetadataHistoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
