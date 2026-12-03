import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  AccountNotFoundExceptionSchema,
  MoveAccountRequestSchema,
  SourceParentNotFoundExceptionSchema,
  DestinationParentNotFoundExceptionSchema,
  DuplicateAccountExceptionSchema,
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

export const xAmzTargetAwsOrganizationsV20161128MoveAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount',
  describeRoute({
    operationId: 'MoveAccount',
    description:
      "<p>Moves an account from its current source parent root or organizational unit (OU) to the specified destination parent root or OU.</p> <p>This operation can be called only from the organization's management account.</p>",
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'SourceParentNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(SourceParentNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DestinationParentNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DestinationParentNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DuplicateAccountException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DuplicateAccountExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccountNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AccountNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AWSOrganizationsNotInUseExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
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
        'x-amz-target': Type.Literal('AWSOrganizationsV20161128.MoveAccount'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(MoveAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
