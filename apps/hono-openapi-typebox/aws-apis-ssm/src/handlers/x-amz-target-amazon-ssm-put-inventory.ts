import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidTypeNameExceptionSchema,
  InvalidItemContentExceptionSchema,
  TotalSizeLimitExceededExceptionSchema,
  ItemSizeLimitExceededExceptionSchema,
  PutInventoryResultSchema,
  PutInventoryRequestSchema,
  ItemContentMismatchExceptionSchema,
  CustomSchemaCountLimitExceededExceptionSchema,
  UnsupportedInventorySchemaVersionExceptionSchema,
  UnsupportedInventoryItemContextExceptionSchema,
  InvalidInventoryItemContextExceptionSchema,
  SubTypeCountLimitExceededExceptionSchema,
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

export const xAmzTargetAmazonSsmPutInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutInventory',
  describeRoute({
    operationId: 'PutInventory',
    description:
      "Bulk update custom inventory items on one or more managed nodes. The request adds an inventory item, if it doesn't already exist, or updates an inventory item, if it does exist.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(PutInventoryResultSchema)) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidInstanceId',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInstanceIdSchema)) },
        },
      },
      '482': {
        description: 'InvalidTypeNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTypeNameExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidItemContentException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidItemContentExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TotalSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TotalSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ItemSizeLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ItemSizeLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ItemContentMismatchException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ItemContentMismatchExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'CustomSchemaCountLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CustomSchemaCountLimitExceededExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'UnsupportedInventorySchemaVersionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedInventorySchemaVersionExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'UnsupportedInventoryItemContextException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedInventoryItemContextExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidInventoryItemContextException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInventoryItemContextExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'SubTypeCountLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SubTypeCountLimitExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('AmazonSSM.PutInventory'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(PutInventoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
