import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RuleSetDoesNotExistExceptionSchema,
  AlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  CreateReceiptRuleResponseSchema,
  ReceiptRuleNameSchema,
  TlsPolicySchema,
  InvalidSnsTopicExceptionSchema,
  InvalidS3ConfigurationExceptionSchema,
  InvalidLambdaFunctionExceptionSchema,
  RuleDoesNotExistExceptionSchema,
  ReceiptActionSchema,
  RecipientSchema,
} from '../components'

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
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateReceiptRuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidSnsTopicException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSnsTopicExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidS3ConfigurationException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3ConfigurationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidLambdaFunctionException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLambdaFunctionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleDoesNotExistExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '486': {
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
          RuleSetName: Schema.String,
          After: Schema.optionalKey(Schema.String),
          Rule: Schema.Struct({
            Name: (() => {
              const M0 = ReceiptRuleNameSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  '<p>The name of the receipt rule. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
            Enabled: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .check(
                  Schema.makeFilter((input) =>
                    Schema.is(
                      Schema.Unknown.annotate({
                        description:
                          'If <code>true</code>, the receipt rule is active. The default value is <code>false</code>.',
                      }),
                    )(input),
                  ),
                ),
            ),
            TlsPolicy: Schema.optionalKey(
              (() => {
                const M0 = TlsPolicySchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Specifies whether Amazon SES should require that incoming email is delivered over a connection encrypted with Transport Layer Security (TLS). If this parameter is set to <code>Require</code>, Amazon SES will bounce emails that are not received over TLS. The default is <code>Optional</code>.',
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ),
            Recipients: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(RecipientSchema)),
              ).check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'The recipient domains and email addresses that the receipt rule applies to. If this field is not specified, this rule will match all recipients under all verified domains.',
                    }),
                  )(input),
                ),
              ),
            ),
            Actions: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(ReceiptActionSchema)),
              ).check(
                Schema.makeFilter((input) =>
                  Schema.is(
                    Schema.Unknown.annotate({
                      description:
                        'An ordered list of actions to perform on messages that match at least one of the recipient email addresses or domains specified in the receipt rule.',
                    }),
                  )(input),
                ),
              ),
            ),
            ScanEnabled: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              )
                .pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                )
                .check(
                  Schema.makeFilter((input) =>
                    Schema.is(
                      Schema.Unknown.annotate({
                        description:
                          'If <code>true</code>, then messages that this receipt rule applies to are scanned for spam and viruses. The default value is <code>false</code>.',
                      }),
                    )(input),
                  ),
                ),
            ),
          }).annotate({
            description:
              '<p>Receipt rules enable you to specify which actions Amazon SES should take when it receives mail on behalf of one or more email addresses or domains that you own.</p> <p>Each receipt rule defines a set of email addresses or domains that it applies to. If the email addresses or domains match at least one recipient address of the message, Amazon SES executes all of the receipt rule\'s actions on the message.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p>',
          }),
          Action: Schema.Literal('CreateReceiptRule'),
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
    '/#Action=CreateReceiptRule',
    describeRoute({
      operationId: 'POST_CreateReceiptRule',
      description:
        '<p>Creates a receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CreateReceiptRuleResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidSnsTopicException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSnsTopicExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidS3ConfigurationException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3ConfigurationExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidLambdaFunctionException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLambdaFunctionExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleDoesNotExistExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '486': {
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
          Action: Schema.Literal('CreateReceiptRule'),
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
