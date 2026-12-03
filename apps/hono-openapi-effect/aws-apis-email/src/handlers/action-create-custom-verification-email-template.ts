import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  CustomVerificationEmailTemplateAlreadyExistsExceptionSchema,
  FromEmailAddressNotVerifiedExceptionSchema,
  CustomVerificationEmailInvalidContentExceptionSchema,
} from '../components'

export const actionCreateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=CreateCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'GET_CreateCustomVerificationEmailTemplate',
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CustomVerificationEmailTemplateAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CustomVerificationEmailTemplateAlreadyExistsExceptionSchema,
                ),
              ),
            },
          },
        },
        '481': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailInvalidContentException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomVerificationEmailInvalidContentExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          FromEmailAddress: Schema.String,
          TemplateSubject: Schema.String,
          TemplateContent: Schema.String,
          SuccessRedirectionURL: Schema.String,
          FailureRedirectionURL: Schema.String,
          Action: Schema.Literal('CreateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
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
    '/#Action=CreateCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'POST_CreateCustomVerificationEmailTemplate',
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CustomVerificationEmailTemplateAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CustomVerificationEmailTemplateAlreadyExistsExceptionSchema,
                ),
              ),
            },
          },
        },
        '481': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailInvalidContentException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(CustomVerificationEmailInvalidContentExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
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
