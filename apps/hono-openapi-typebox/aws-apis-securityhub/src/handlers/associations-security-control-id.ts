import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidAccessExceptionSchema,
  ListStandardsControlAssociationsResponseSchema,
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

export const associationsSecurityControlIdHandler = new Hono().get(
  '/associations#SecurityControlId',
  describeRoute({
    operationId: 'ListStandardsControlAssociations',
    description:
      ' Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListStandardsControlAssociationsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalExceptionSchema)) },
        },
      },
      '481': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidAccessException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAccessExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        SecurityControlId: Type.String({ pattern: '.*\\S.*' }),
        NextToken: Type.Optional(Type.String()),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
