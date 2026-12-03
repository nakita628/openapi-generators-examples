import { t, type UnwrapSchema } from 'elysia'

export const DeliveryIssuesModel = {
  CreateDeliveryIssueBody: t.Object(
    {
      client_comments: t.Optional(t.String({ description: "The user's comments." })),
      description: t.String({ description: 'The description of the message.' }),
      email_address: t.String({ description: "The user's email address." }),
      message_id: t.String({ description: 'The message id of the message.' }),
      type: t.String({
        description:
          'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
      }),
    },
    {
      example: {
        client_comments: 'test',
        description: 'This is a test',
        email_address: 'john_doe@user.com',
        message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
        type: 'SMS',
      },
    },
  ),
} as const

export type DeliveryIssuesModel = {
  [k in keyof typeof DeliveryIssuesModel]: UnwrapSchema<(typeof DeliveryIssuesModel)[k]>
}
