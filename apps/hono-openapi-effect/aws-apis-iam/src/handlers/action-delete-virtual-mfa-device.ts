import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteConflictExceptionSchema,
} from '../components'

export const actionDeleteVirtualMfaDeviceHandler = new Hono()
  .get(
    '/#Action=DeleteVirtualMFADevice',
    describeRoute({
      operationId: 'GET_DeleteVirtualMFADevice',
      description:
        "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DeleteConflictException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteConflictExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SerialNumber: Schema.String.check(
            Schema.isPattern(/[\w+=\/:,.@-]+/),
            Schema.makeFilter((input) => [...input].length >= 9, {
              expected: 'a string of at least 9 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
          Action: Schema.Literal('DeleteVirtualMFADevice'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteVirtualMFADevice',
    describeRoute({
      operationId: 'POST_DeleteVirtualMFADevice',
      description:
        "<p>Deletes a virtual MFA device.</p> <note> <p> You must deactivate a user's virtual MFA device before you can delete it. For information about deactivating MFA devices, see <a>DeactivateMFADevice</a>. </p> </note>",
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DeleteConflictException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteConflictExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteVirtualMFADevice'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
