import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RuleSetDoesNotExistExceptionSchema,
  RuleDoesNotExistExceptionSchema,
  SetReceiptRulePositionResponseSchema,
} from '../components'

export const actionSetReceiptRulePositionHandler = new Hono()
  .get(
    '/#Action=SetReceiptRulePosition',
    describeRoute({
      operationId: 'GET_SetReceiptRulePosition',
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SetReceiptRulePositionResponseSchema)),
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
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleDoesNotExistExceptionSchema)),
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
          RuleName: Schema.String,
          After: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('SetReceiptRulePosition'),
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
    '/#Action=SetReceiptRulePosition',
    describeRoute({
      operationId: 'POST_SetReceiptRulePosition',
      description:
        '<p>Sets the position of the specified receipt rule in the receipt rule set.</p> <p>For information about managing receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(SetReceiptRulePositionResponseSchema)),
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
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleDoesNotExistExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetReceiptRulePosition'),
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
