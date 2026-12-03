import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityNotFoundExceptionSchema,
  EntityStateExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  EmailAddressInUseExceptionSchema,
  MailDomainNotFoundExceptionSchema,
  MailDomainStateExceptionSchema,
  NameAvailabilityExceptionSchema,
  UpdateResourceResponseSchema,
  UpdateResourceRequestSchema,
  InvalidConfigurationExceptionSchema,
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

export const xAmzTargetWorkMailServiceUpdateResourceHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateResource',
  describeRoute({
    operationId: 'UpdateResource',
    description:
      'Updates data for the resource. To have the latest information, it must be preceded by a <a>DescribeResource</a> call. The dataset in the request should be the one expected when performing another <code>DescribeResource</code> call.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateResourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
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
        description: 'InvalidConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidConfigurationExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EmailAddressInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EmailAddressInUseExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'MailDomainNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MailDomainNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'MailDomainStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(MailDomainStateExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'NameAvailabilityException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NameAvailabilityExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationStateExceptionSchema)),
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
        'x-amz-target': Type.Literal('WorkMailService.UpdateResource'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
