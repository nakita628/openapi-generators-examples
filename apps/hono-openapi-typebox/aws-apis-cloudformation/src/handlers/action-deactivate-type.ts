import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CFNRegistryExceptionSchema,
  TypeNotFoundExceptionSchema,
  DeactivateTypeOutputSchema,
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

export const actionDeactivateTypeHandler = new Hono()
  .get(
    '/#Action=DeactivateType',
    describeRoute({
      operationId: 'GET_DeactivateType',
      description:
        "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeactivateTypeOutputSchema)) },
          },
        },
        '480': {
          description: 'CFNRegistryException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CFNRegistryExceptionSchema)) },
          },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TypeNotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          TypeName: Type.Optional(
            Type.String({
              pattern: '[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}',
              minLength: 10,
              maxLength: 204,
            }),
          ),
          Type: Type.Optional(
            Type.Union([Type.Literal('RESOURCE'), Type.Literal('MODULE'), Type.Literal('HOOK')]),
          ),
          Arn: Type.Optional(
            Type.String({
              pattern:
                'arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type/.+',
              maxLength: 1024,
            }),
          ),
          Action: Type.Literal('DeactivateType'),
          Version: Type.Literal('2010-05-15'),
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
  .post(
    '/#Action=DeactivateType',
    describeRoute({
      operationId: 'POST_DeactivateType',
      description:
        "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DeactivateTypeOutputSchema)) },
          },
        },
        '480': {
          description: 'CFNRegistryException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CFNRegistryExceptionSchema)) },
          },
        },
        '481': {
          description: 'TypeNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TypeNotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeactivateType'),
          Version: Type.Literal('2010-05-15'),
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
