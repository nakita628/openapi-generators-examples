import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  FromEmailAddressNotVerifiedExceptionSchema,
  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
  MessageRejectedSchema,
  SendCustomVerificationEmailResponseSchema,
  ProductionAccessNotGrantedExceptionSchema,
} from '../components'

export const actionSendCustomVerificationEmailHandler = new Hono()
  .get(
    '/#Action=SendCustomVerificationEmail',
    describeRoute({
      operationId: 'GET_SendCustomVerificationEmail',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SendCustomVerificationEmailResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MessageRejectedSchema)) },
          },
        },
        '481': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
                ),
              ),
            },
          },
        },
        '483': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'ProductionAccessNotGrantedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProductionAccessNotGrantedExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmailAddress: Schema.String,
          TemplateName: Schema.String,
          ConfigurationSetName: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('SendCustomVerificationEmail'),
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
    '/#Action=SendCustomVerificationEmail',
    describeRoute({
      operationId: 'POST_SendCustomVerificationEmail',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(SendCustomVerificationEmailResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(MessageRejectedSchema)) },
          },
        },
        '481': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema),
              ),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
                ),
              ),
            },
          },
        },
        '483': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema),
              ),
            },
          },
        },
        '484': {
          description: 'ProductionAccessNotGrantedException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(ProductionAccessNotGrantedExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SendCustomVerificationEmail'),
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
