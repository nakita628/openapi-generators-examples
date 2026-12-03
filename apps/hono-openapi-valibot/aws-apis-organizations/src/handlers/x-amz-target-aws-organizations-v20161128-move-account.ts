import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'SourceParentNotFoundException',
        content: { 'application/json': { schema: resolver(SourceParentNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'DestinationParentNotFoundException',
        content: {
          'application/json': { schema: resolver(DestinationParentNotFoundExceptionSchema) },
        },
      },
      '484': {
        description: 'DuplicateAccountException',
        content: { 'application/json': { schema: resolver(DuplicateAccountExceptionSchema) } },
      },
      '485': {
        description: 'AccountNotFoundException',
        content: { 'application/json': { schema: resolver(AccountNotFoundExceptionSchema) } },
      },
      '486': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '487': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '488': {
        description: 'AWSOrganizationsNotInUseException',
        content: {
          'application/json': { schema: resolver(AWSOrganizationsNotInUseExceptionSchema) },
        },
      },
      '489': {
        description: 'ServiceException',
        content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSOrganizationsV20161128.MoveAccount'),
    }),
  ),
  validator('json', MoveAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
