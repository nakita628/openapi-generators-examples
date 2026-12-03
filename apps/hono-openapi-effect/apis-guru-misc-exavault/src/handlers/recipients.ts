import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ShareRecipientsResponseSchema } from '../components'

export const recipientsHandler = new Hono().post(
  '/recipients/shares/invites/:shareId',
  describeRoute({
    description:
      'Resend invitations to one or all recipients attached to specified share. The most recent message that was sent for the share will be re-used for this email.\n\nYou can use [GET /shares/{id}](#operation/getShareById) to view the recipient list and message history for a share. Use [PATCH /shares/{id}](#operation/updateShareById) to add or remove recipients.',
    operationId: 'resendInvitationsForShare',
    responses: {
      '201': {
        content: {
          'application/json': {
            example: {
              data: ['test+3@example.com', 'test+4@example.com', 'test+5@example.com'],
              responseStatus: 201,
            },
            schema: resolver(Schema.toStandardSchemaV1(ShareRecipientsResponseSchema)),
          },
        },
        description: 'Successful operation',
      },
    },
    summary: 'Resend invitations to share recipients',
    tags: ['Recipients'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        shareId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        recipientId: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'ID number of recipient to send a new invitation to.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
