import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotFoundExceptionSchema,
  ConcurrentModificationExceptionSchema,
  UpdateAddressBookResponseSchema,
  UpdateAddressBookRequestSchema,
  NameInUseExceptionSchema,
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

export const xAmzTargetAlexaForBusinessUpdateAddressBookHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.UpdateAddressBook',
  describeRoute({
    operationId: 'UpdateAddressBook',
    description: 'Updates address book details by the address book ARN.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateAddressBookResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NotFoundException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NotFoundExceptionSchema)) },
        },
      },
      '481': {
        description: 'NameInUseException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NameInUseExceptionSchema)) },
        },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Type.Literal('AlexaForBusiness.UpdateAddressBook'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateAddressBookRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
