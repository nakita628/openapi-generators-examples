import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GetRawMessageContentResponseSchema,
  ResourceNotFoundExceptionSchema,
  PutRawMessageContentResponseSchema,
  S3ReferenceSchema,
  InvalidContentLocationSchema,
  MessageRejectedSchema,
  MessageFrozenSchema,
} from '../components'

export const messagesHandler = new Hono()
  .get(
    '/messages/:messageId',
    describeRoute({
      operationId: 'GetRawMessageContent',
      description: 'Retrieves the raw content of an in-transit email message, in MIME format.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetRawMessageContentResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.regex(/[a-z0-9\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(120),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:messageId',
    describeRoute({
      operationId: 'PutRawMessageContent',
      description:
        '<p>Updates the raw content of an in-transit email message, in MIME format.</p> <p>This example describes how to update in-transit email message. For more information and examples for using this API, see <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/update-with-lambda.html"> Updating message content with AWS Lambda</a>.</p> <note> <p>Updates to an in-transit message only appear when you call <code>PutRawMessageContent</code> from an AWS Lambda function configured with a synchronous <a href="https://docs.aws.amazon.com/workmail/latest/adminguide/lambda.html#synchronous-rules"> Run Lambda</a> rule. If you call <code>PutRawMessageContent</code> on a delivered or sent message, the message remains unchanged, even though <a href="https://docs.aws.amazon.com/workmail/latest/APIReference/API_messageflow_GetRawMessageContent.html">GetRawMessageContent</a> returns an updated message. </p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutRawMessageContentResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidContentLocation',
          content: { 'application/json': { schema: resolver(InvalidContentLocationSchema) } },
        },
        '482': {
          description: 'MessageRejected',
          content: { 'application/json': { schema: resolver(MessageRejectedSchema) } },
        },
        '483': {
          description: 'MessageFrozen',
          content: { 'application/json': { schema: resolver(MessageFrozenSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        messageId: v.pipe(
          v.string(),
          v.regex(/[a-z0-9\-]*/),
          v.minCodePoints(1),
          v.maxCodePoints(120),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        content: v.pipe(
          v.partial(
            v.object({
              s3Reference: v.intersect([
                S3ReferenceSchema,
                v.pipe(v.any(), v.description('The S3 reference of an email message.')),
              ]),
            }),
          ),
          v.description(
            '<p>Provides the MIME content of the updated email message as an S3 object. All MIME content must meet the following criteria:</p> <ul> <li> <p>Each part of a multipart MIME message must be formatted properly.</p> </li> <li> <p>Attachments must be of a content type that Amazon SES supports. For more information, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/mime-types-appendix.html">Unsupported Attachment Types</a>.</p> </li> <li> <p>If any of the MIME parts in a message contain content that is outside of the 7-bit ASCII character range, we recommend encoding that content.</p> </li> <li> <p>Per <a href="https://tools.ietf.org/html/rfc5321#section-4.5.3.1.6">RFC 5321</a>, the maximum length of each line of text, including the &lt;CRLF&gt;, must not exceed 1,000 characters.</p> </li> <li> <p>The message must contain all the required header fields. Check the returned error message for more information.</p> </li> <li> <p>The value of immutable headers must remain unchanged. Check the returned error message for more information.</p> </li> <li> <p>Certain unique headers can only appear once. Check the returned error message for more information.</p> </li> </ul>',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
