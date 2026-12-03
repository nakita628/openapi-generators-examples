import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NotFoundExceptionSchema,
  OperationFailureExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountSetupInProgressExceptionSchema,
  UnauthenticatedExceptionSchema,
  GetRelationalDatabaseMasterUserPasswordResultSchema,
  GetRelationalDatabaseMasterUserPasswordRequestSchema,
} from '../components'

export const xAmzTargetLightsail20161128GetRelationalDatabaseMasterUserPasswordHandler =
  new Hono().post(
    '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMasterUserPassword',
    describeRoute({
      operationId: 'GetRelationalDatabaseMasterUserPassword',
      description:
        '<p>Returns the current, previous, or pending versions of the master user password for a Lightsail database.</p> <p>The <code>GetRelationalDatabaseMasterUserPassword</code> operation supports tag-based access control via resource tags applied to the resource identified by relationalDatabaseName.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetRelationalDatabaseMasterUserPasswordResultSchema),
            },
          },
        },
        '480': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '481': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '482': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '483': {
          description: 'OperationFailureException',
          content: { 'application/json': { schema: resolver(OperationFailureExceptionSchema) } },
        },
        '484': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '485': {
          description: 'AccountSetupInProgressException',
          content: {
            'application/json': { schema: resolver(AccountSetupInProgressExceptionSchema) },
          },
        },
        '486': {
          description: 'UnauthenticatedException',
          content: { 'application/json': { schema: resolver(UnauthenticatedExceptionSchema) } },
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
        'x-amz-target': v.literal('Lightsail_20161128.GetRelationalDatabaseMasterUserPassword'),
      }),
    ),
    validator('json', GetRelationalDatabaseMasterUserPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
