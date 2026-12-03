import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  UnsupportedOperationSchema,
  SendMessageResultSchema,
  InvalidMessageContentsSchema,
} from '../components'

export const actionSendMessageHandler = new Hono().post(
  '/#Action=SendMessage',
  describeRoute({
    operationId: 'POST_SendMessage',
    description:
      '<p>Delivers a message to the specified queue.</p> <important> <p>A message can include only XML, JSON, and unformatted text. The following Unicode characters are allowed:</p> <p> <code>#x9</code> | <code>#xA</code> | <code>#xD</code> | <code>#x20</code> to <code>#xD7FF</code> | <code>#xE000</code> to <code>#xFFFD</code> | <code>#x10000</code> to <code>#x10FFFF</code> </p> <p>Any characters not included in this list will be rejected. For more information, see the <a href="http://www.w3.org/TR/REC-xml/#charsets">W3C specification for characters</a>.</p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(SendMessageResultSchema)) },
        },
      },
      '480': {
        description: 'InvalidMessageContents',
        content: {
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidMessageContentsSchema)) },
        },
      },
      '481': {
        description: 'UnsupportedOperation',
        content: {
          'text/xml': { schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        Action: Schema.Literal('SendMessage'),
        Version: Schema.Literal('2012-11-05'),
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
