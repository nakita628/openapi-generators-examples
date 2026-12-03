import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  DeleteInventoryResultSchema,
  DeleteInventoryRequestSchema,
  InvalidTypeNameExceptionSchema,
  InvalidOptionExceptionSchema,
  InvalidDeleteInventoryParametersExceptionSchema,
  InvalidInventoryRequestExceptionSchema,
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

export const xAmzTargetAmazonSsmDeleteInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteInventory',
  describeRoute({
    operationId: 'DeleteInventory',
    description:
      'Delete a custom inventory type or the data associated with a custom Inventory type. Deleting a custom inventory type is also referred to as deleting a custom inventory schema.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DeleteInventoryResultSchema)) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidTypeNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTypeNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidOptionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidOptionExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidDeleteInventoryParametersException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeleteInventoryParametersExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidInventoryRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInventoryRequestExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonSSM.DeleteInventory'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteInventoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
