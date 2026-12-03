import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidOperationExceptionSchema,
  OperationNotFoundExceptionSchema,
  DeactivateOrganizationsAccessOutputSchema,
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

export const actionDeactivateOrganizationsAccessHandler = new Hono()
  .get(
    '/#Action=DeactivateOrganizationsAccess',
    describeRoute({
      operationId: 'GET_DeactivateOrganizationsAccess',
      description:
        'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeactivateOrganizationsAccessOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidOperationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)) },
          },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OperationNotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeactivateOrganizationsAccess'),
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
    '/#Action=DeactivateOrganizationsAccess',
    describeRoute({
      operationId: 'POST_DeactivateOrganizationsAccess',
      description:
        'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(DeactivateOrganizationsAccessOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidOperationException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidOperationExceptionSchema)) },
          },
        },
        '481': {
          description: 'OperationNotFoundException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(OperationNotFoundExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DeactivateOrganizationsAccess'),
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
