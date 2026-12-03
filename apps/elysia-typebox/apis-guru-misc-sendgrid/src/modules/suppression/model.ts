import { t, type UnwrapSchema } from 'elysia'
import { BounceResponseSchema, InvalidEmailSchema } from '../../components/schemas'

export const SuppressionModel = {
  GETSuppressionBlocksQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETSuppressionBlocksHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionBlocksHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionBlocksBody: t.Object(
    {
      delete_all: t.Optional(
        t.Boolean({ description: 'Indicates if you want to delete all blocked email addresses.' }),
      ),
      emails: t.Optional(
        t.Array(t.String(), {
          description: 'The specific blocked email addresses that you want to delete.',
        }),
      ),
    },
    { example: { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] } },
  ),
  DELETESuppressionBlocksResponse204: t.Object({}),
  GETSuppressionBlocksEmailParams: t.Object({ email: t.String({ format: 'email' }) }),
  GETSuppressionBlocksEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionBlocksEmailParams: t.Object({ email: t.String({ format: 'email' }) }),
  DELETESuppressionBlocksEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionBlocksEmailResponse204: t.Object({}),
  GETSuppressionBouncesQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETSuppressionBouncesHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETSuppressionBouncesResponse200: t.Array(BounceResponseSchema),
  DELETESuppressionBouncesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionBouncesBody: t.Object(
    {
      delete_all: t.Optional(
        t.Boolean({
          description:
            'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
        }),
      ),
      emails: t.Optional(
        t.Array(t.String(), {
          description:
            'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
        }),
      ),
    },
    { example: { delete_all: false, emails: ['example@example.com', 'example2@example.com'] } },
  ),
  DELETESuppressionBouncesResponse204: t.Unknown(),
  GETSuppressionBouncesEmailParams: t.Object({ email: t.String() }),
  GETSuppressionBouncesEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETSuppressionBouncesEmailResponse200: t.Array(BounceResponseSchema),
  DELETESuppressionBouncesEmailParams: t.Object({ email: t.String() }),
  DELETESuppressionBouncesEmailQuery: t.Object({ email_address: t.String({ format: 'email' }) }),
  DELETESuppressionBouncesEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionBouncesEmailBody: t.Unknown(),
  DELETESuppressionBouncesEmailResponse204: t.Object({}),
  GETSuppressionInvalidEmailsQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETSuppressionInvalidEmailsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETSuppressionInvalidEmailsResponse200: t.Array(InvalidEmailSchema, {
    description: 'The list of invalid email addresses.',
  }),
  DELETESuppressionInvalidEmailsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionInvalidEmailsBody: t.Object(
    {
      delete_all: t.Optional(
        t.Boolean({
          description:
            'Indicates if you want to remove all email address from the invalid emails list.',
        }),
      ),
      emails: t.Optional(
        t.Array(t.String({ format: 'email' }), {
          description: 'The list of specific email addresses that you want to remove.',
        }),
      ),
    },
    { example: { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] } },
  ),
  DELETESuppressionInvalidEmailsResponse204: t.Object({}),
  GETSuppressionInvalidEmailsEmailParams: t.Object({ email: t.String() }),
  GETSuppressionInvalidEmailsEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETSuppressionInvalidEmailsEmailResponse200: t.Array(InvalidEmailSchema, {
    minItems: 0,
    maxItems: 1,
    description: 'A specific invalid email.',
  }),
  DELETESuppressionInvalidEmailsEmailParams: t.Object({ email: t.String() }),
  DELETESuppressionInvalidEmailsEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionInvalidEmailsEmailResponse204: t.Object({}),
  GETSuppressionSpamReportsQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETSuppressionSpamReportsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionSpamReportsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionSpamReportsBody: t.Object(
    {
      delete_all: t.Optional(
        t.Boolean({
          description:
            'Indicates if you want to delete all email addresses on the spam report list.',
        }),
      ),
      emails: t.Optional(
        t.Array(t.String(), {
          description:
            'A list of specific email addresses that you want to remove from the spam report list.',
        }),
      ),
    },
    { example: { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] } },
  ),
  DELETESuppressionSpamReportsResponse204: t.Object({}),
  GETSuppressionSpamReportsEmailParams: t.Object({ email: t.String({ format: 'email' }) }),
  GETSuppressionSpamReportsEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionSpamReportsEmailParams: t.Object({ email: t.String({ format: 'email' }) }),
  DELETESuppressionSpamReportsEmailHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETESuppressionSpamReportsEmailResponse204: t.Object({}),
  GETSuppressionUnsubscribesQuery: t.Object({
    start_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    end_time: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GETSuppressionUnsubscribesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETSuppressionUnsubscribesResponse200: t.Array(
    t.Object({
      created: t.Integer({
        maximum: 9007199254740991,
        description:
          'A Unix timestamp indicating when the recipient was added to the global suppression list.',
      }),
      email: t.String({
        format: 'email',
        description: 'The email address of the recipient who is globally suppressed.',
      }),
    }),
  ),
} as const

export type SuppressionModel = {
  [k in keyof typeof SuppressionModel]: UnwrapSchema<(typeof SuppressionModel)[k]>
}
