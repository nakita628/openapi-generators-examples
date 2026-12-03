import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  CreateAliasResponseSchema,
  CreateAliasRequestSchema,
  EmailAddressInUseExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  LimitExceededExceptionSchema,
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

export const xAmzTargetWorkMailServiceCreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateAlias',
  describeRoute({
    operationId: 'CreateAlias',
    description: 'Adds an alias to the set of a given member (user or group) of WorkMail.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateAliasResponseSchema)) },
        },
      },
      '480': {
        description: 'EmailAddressInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EmailAddressInUseExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'EntityStateException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EntityStateExceptionSchema)) },
        },
      },
      '483': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'MailDomainNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MailDomainNotFoundExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'MailDomainStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MailDomainStateExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('WorkMailService.CreateAlias'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateAliasRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
