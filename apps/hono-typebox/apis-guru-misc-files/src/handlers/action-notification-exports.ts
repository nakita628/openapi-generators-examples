import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionNotificationExportsHandler = new Hono()
  .post(
    '/action_notification_exports',
    tbValidator(
      'form',
      Type.Object({
        end_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'End date/time of export range.',
            examples: ['2000-01-01T01:00:00Z'],
          }),
        ),
        query_folder: Type.Optional(
          Type.String({
            description: 'Return notifications that were triggered by actions in this folder.',
            examples: ['MyFolder'],
          }),
        ),
        query_message: Type.Optional(
          Type.String({
            description: 'Error message associated with the request, if any.',
            examples: ['Connection Refused'],
          }),
        ),
        query_path: Type.Optional(
          Type.String({
            description:
              'Return notifications that were triggered by actions on this specific path.',
            examples: ['MyFile.txt'],
          }),
        ),
        query_request_method: Type.Optional(
          Type.String({
            description: 'The HTTP request method used by the webhook.',
            examples: ['GET'],
          }),
        ),
        query_request_url: Type.Optional(
          Type.String({
            description: 'The target webhook URL.',
            examples: ['http://example.com/webhook'],
          }),
        ),
        query_status: Type.Optional(
          Type.String({
            description:
              'The HTTP status returned from the server in response to the webhook request.',
            examples: ['200'],
          }),
        ),
        query_success: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        start_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'Start date/time of export range.',
            examples: ['2000-01-01T01:00:00Z'],
          }),
        ),
        user_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/action_notification_exports/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
