import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  FromEmailAddressNotVerifiedExceptionSchema,
  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
  MessageRejectedSchema,
  SendCustomVerificationEmailResponseSchema,
  ProductionAccessNotGrantedExceptionSchema,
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
              schema: resolver(toStandardSchemaV1(SendCustomVerificationEmailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(MessageRejectedSchema)) } },
        },
        '481': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ProductionAccessNotGrantedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ProductionAccessNotGrantedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          EmailAddress: Type.String(),
          TemplateName: Type.String(),
          ConfigurationSetName: Type.Optional(Type.String()),
          Action: Type.Literal('SendCustomVerificationEmail'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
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
              schema: resolver(toStandardSchemaV1(SendCustomVerificationEmailResponseSchema)),
            },
          },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(MessageRejectedSchema)) } },
        },
        '481': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ProductionAccessNotGrantedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ProductionAccessNotGrantedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('SendCustomVerificationEmail'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
