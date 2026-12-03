import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RuleSetDoesNotExistExceptionSchema,
  AlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  CreateReceiptRuleResponseSchema,
  ReceiptRuleNameSchema,
  TlsPolicySchema,
  RecipientsListSchema,
  ReceiptActionsListSchema,
  InvalidSnsTopicExceptionSchema,
  InvalidS3ConfigurationExceptionSchema,
  InvalidLambdaFunctionExceptionSchema,
  RuleDoesNotExistExceptionSchema,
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

export const actionCreateReceiptRuleHandler = new Hono()
  .get(
    '/#Action=CreateReceiptRule',
    describeRoute({
      operationId: 'GET_CreateReceiptRule',
      description:
        '<p>Creates a receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateReceiptRuleResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidSnsTopicException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSnsTopicExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidS3ConfigurationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidS3ConfigurationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidLambdaFunctionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidLambdaFunctionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)) },
          },
        },
        '484': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RuleDoesNotExistExceptionSchema)) },
          },
        },
        '485': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          RuleSetName: Type.String(),
          After: Type.Optional(Type.String()),
          Rule: Type.Object(
            {
              Name: Type.Intersect([
                ReceiptRuleNameSchema,
                Type.Any({
                  description:
                    '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                }),
              ]),
              Enabled: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
                  }),
                ]),
              ),
              TlsPolicy: Type.Optional(
                Type.Intersect([
                  TlsPolicySchema,
                  Type.Any({
                    description:
                      'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
                  }),
                ]),
              ),
              Recipients: Type.Optional(
                Type.Intersect([
                  RecipientsListSchema,
                  Type.Any({
                    description:
                      'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
                  }),
                ]),
              ),
              Actions: Type.Optional(
                Type.Intersect([
                  ReceiptActionsListSchema,
                  Type.Any({
                    description:
                      'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
                  }),
                ]),
              ),
              ScanEnabled: Type.Optional(
                Type.Intersect([
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  Type.Any({
                    description:
                      'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
            },
          ),
          Action: Type.Literal('CreateReceiptRule'),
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
    '/#Action=CreateReceiptRule',
    describeRoute({
      operationId: 'POST_CreateReceiptRule',
      description:
        '<p>Creates a receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateReceiptRuleResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidSnsTopicException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSnsTopicExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidS3ConfigurationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidS3ConfigurationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidLambdaFunctionException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidLambdaFunctionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)) },
          },
        },
        '484': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RuleDoesNotExistExceptionSchema)) },
          },
        },
        '485': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateReceiptRule'),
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
