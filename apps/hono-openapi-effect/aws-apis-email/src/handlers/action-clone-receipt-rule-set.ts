import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CloneReceiptRuleSetResponseSchema,
  RuleSetDoesNotExistExceptionSchema,
  AlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
} from '../components'

export const actionCloneReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=CloneReceiptRuleSet',
    describeRoute({
      operationId: 'GET_CloneReceiptRuleSet',
      description:
        '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CloneReceiptRuleSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleSetName: Schema.String,
          OriginalRuleSetName: Schema.String,
          Action: Schema.Literal('CloneReceiptRuleSet'),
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
    '/#Action=CloneReceiptRuleSet',
    describeRoute({
      operationId: 'POST_CloneReceiptRuleSet',
      description:
        '<p>Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set.</p> <p>For information about setting up rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rule-set.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(CloneReceiptRuleSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(AlreadyExistsExceptionSchema)),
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
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CloneReceiptRuleSet'),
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
