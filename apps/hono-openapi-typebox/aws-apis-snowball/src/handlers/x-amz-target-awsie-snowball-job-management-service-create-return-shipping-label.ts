import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidJobStateExceptionSchema,
  InvalidResourceExceptionSchema,
  InvalidInputCombinationExceptionSchema,
  CreateReturnShippingLabelResultSchema,
  CreateReturnShippingLabelRequestSchema,
  ConflictExceptionSchema,
  ReturnShippingLabelAlreadyExistsExceptionSchema,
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

export const xAmzTargetAwsieSnowballJobManagementServiceCreateReturnShippingLabelHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    describeRoute({
      operationId: 'CreateReturnShippingLabel',
      description:
        'Creates a shipping label that will be used to return the Snow device to Amazon Web Services.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateReturnShippingLabelResultSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidResourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidResourceExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidJobStateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidJobStateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidInputCombinationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidInputCombinationExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '484': {
          description: 'ReturnShippingLabelAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReturnShippingLabelAlreadyExistsExceptionSchema)),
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
          'x-amz-target': Type.Literal(
            'AWSIESnowballJobManagementService.CreateReturnShippingLabel',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateReturnShippingLabelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
