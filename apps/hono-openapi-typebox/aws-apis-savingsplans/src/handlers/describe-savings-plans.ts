import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeSavingsPlansResponseSchema,
  SavingsPlanArnSchema,
  SavingsPlanIdSchema,
  SavingsPlanStateSchema,
  SavingsPlanFilterSchema,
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

export const describeSavingsPlansHandler = new Hono().post(
  '/DescribeSavingsPlans',
  describeRoute({
    operationId: 'DescribeSavingsPlans',
    description: 'Describes the specified Savings Plans.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeSavingsPlansResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        savingsPlanArns: Type.Optional(
          Type.Array(SavingsPlanArnSchema, {
            maxItems: 100,
            description: 'The Amazon Resource Names (ARN) of the Savings Plans.',
          }),
        ),
        savingsPlanIds: Type.Optional(
          Type.Array(SavingsPlanIdSchema, { description: 'The IDs of the Savings Plans.' }),
        ),
        nextToken: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9/=\\+]+$',
            maxLength: 1024,
            description: 'The token for the next page of results.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          }),
        ),
        states: Type.Optional(Type.Array(SavingsPlanStateSchema, { description: 'The states.' })),
        filters: Type.Optional(
          Type.Array(SavingsPlanFilterSchema, { description: 'The filters.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
