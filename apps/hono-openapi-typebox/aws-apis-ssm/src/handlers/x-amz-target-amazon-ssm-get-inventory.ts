import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalServerErrorSchema,
  InvalidTypeNameExceptionSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  GetInventoryResultSchema,
  GetInventoryRequestSchema,
  InvalidInventoryGroupExceptionSchema,
  InvalidAggregatorExceptionSchema,
  InvalidResultAttributeExceptionSchema,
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

export const xAmzTargetAmazonSsmGetInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetInventory',
  describeRoute({
    operationId: 'GetInventory',
    description:
      'Query inventory information. This includes managed node status, such as <code>Stopped</code> or <code>Terminated</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetInventoryResultSchema)) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'InvalidFilter',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidFilterSchema)) },
        },
      },
      '482': {
        description: 'InvalidInventoryGroupException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidInventoryGroupExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextToken',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidNextTokenSchema)) },
        },
      },
      '484': {
        description: 'InvalidTypeNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTypeNameExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidAggregatorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAggregatorExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidResultAttributeException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidResultAttributeExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        'x-amz-target': Type.Literal('AmazonSSM.GetInventory'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetInventoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
