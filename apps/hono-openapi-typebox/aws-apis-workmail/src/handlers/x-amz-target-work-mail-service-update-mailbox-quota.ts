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
  UpdateMailboxQuotaResponseSchema,
  UpdateMailboxQuotaRequestSchema,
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

export const xAmzTargetWorkMailServiceUpdateMailboxQuotaHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateMailboxQuota',
  describeRoute({
    operationId: 'UpdateMailboxQuota',
    description: "Updates a user's current mailbox quota for a specified organization and user.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateMailboxQuotaResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'EntityStateException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EntityStateExceptionSchema)) },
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
        'x-amz-target': Type.Literal('WorkMailService.UpdateMailboxQuota'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateMailboxQuotaRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
