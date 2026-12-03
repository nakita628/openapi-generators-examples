import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'SourceParentNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SourceParentNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DestinationParentNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DestinationParentNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DuplicateAccountException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateAccountExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'AccountNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccountNotFoundExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AWSOrganizationsNotInUseExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'ServiceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ServiceExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSOrganizationsV20161128.MoveAccount'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(MoveAccountRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
