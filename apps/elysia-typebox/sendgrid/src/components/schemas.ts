import { t } from 'elysia'

export const MailFromSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      description:
        'The email address from which messages are sent. This address should be a verified sender in your Twilio SendGrid account. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    }),
    name: t.Optional(
      t.String({
        description:
          'A name or title associated with the email address such as "Support" or "Alex".',
      }),
    ),
  },
  { title: 'From Email Object' },
)

export const MailToSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      description:
        'An email address to which a message is sent. Email addresses specified in `personalizations` will override addresses set at the message level outside of the `personalizations` object.',
    }),
    name: t.Optional(
      t.String({
        description: 'A name or title associated with the email address such as "Alex".',
      }),
    ),
  },
  { title: 'To Email Object' },
)

export const MailBatchResponseSchema = t.Object(
  { batch_id: t.Optional(t.String({ description: 'A mail batch ID.' })) },
  {
    example: { batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi' },
    title: 'Mail Batch and Batch ID Response Schema',
  },
)

export const ErrorResponseSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ description: 'An error message.' })),
          field: t.Optional(
            t.Union([
              t.String({
                description:
                  'When applicable, this property value will be the field that generated the error.',
              }),
              t.Null(),
            ]),
          ),
          help: t.Optional(
            t.Object(
              {},
              {
                description:
                  'When applicable, this property value will be helper text or a link to documentation to help you troubleshoot the error.',
              },
            ),
          ),
        }),
      ),
    ),
    id: t.Optional(
      t.String({ description: 'When applicable, this property value will be an error ID.' }),
    ),
  },
  { example: { errors: [{ field: 'field_name', message: 'error message' }] } },
)

export const ContentEncodingSchema = t.Literal('gzip')

export const DispositionSchema = t.UnionEnum(['inline', 'attachment'], { default: undefined })
