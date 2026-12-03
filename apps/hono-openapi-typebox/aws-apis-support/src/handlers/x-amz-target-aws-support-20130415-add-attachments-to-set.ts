import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddAttachmentsToSetResponseSchema,
  AddAttachmentsToSetRequestSchema,
  InternalServerErrorSchema,
  AttachmentSetIdNotFoundSchema,
  AttachmentSetExpiredSchema,
  AttachmentSetSizeLimitExceededSchema,
  AttachmentLimitExceededSchema,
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

export const xAmzTargetAwsSupport20130415AddAttachmentsToSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
  describeRoute({
    operationId: 'AddAttachmentsToSet',
    description:
      '<p>Adds one or more attachments to an attachment set. </p> <p>An attachment set is a temporary container for attachments that you add to a case or case communication. The set is available for 1 hour after it\'s created. The <code>expiryTime</code> returned in the response is when the set expires. </p> <note> <ul> <li> <p>You must have a Business, Enterprise On-Ramp, or Enterprise Support plan to use the Amazon Web Services Support API. </p> </li> <li> <p>If you call the Amazon Web Services Support API from an account that doesn\'t have a Business, Enterprise On-Ramp, or Enterprise Support plan, the <code>SubscriptionRequiredException</code> error message appears. For information about changing your support plan, see <a href="http://aws.amazon.com/premiumsupport/">Amazon Web Services Support</a>.</p> </li> </ul> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AddAttachmentsToSetResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalServerErrorSchema)) },
        },
      },
      '481': {
        description: 'AttachmentSetIdNotFound',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttachmentSetIdNotFoundSchema)),
          },
        },
      },
      '482': {
        description: 'AttachmentSetExpired',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AttachmentSetExpiredSchema)) },
        },
      },
      '483': {
        description: 'AttachmentSetSizeLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttachmentSetSizeLimitExceededSchema)),
          },
        },
      },
      '484': {
        description: 'AttachmentLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttachmentLimitExceededSchema)),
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
        'x-amz-target': Type.Literal('AWSSupport_20130415.AddAttachmentsToSet'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AddAttachmentsToSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
