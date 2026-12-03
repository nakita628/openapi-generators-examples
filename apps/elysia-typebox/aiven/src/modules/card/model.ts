import { t, type UnwrapSchema } from 'elysia'

export const CardModel = {
  UserCreditCardsListResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UserCreditCardAddResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UserCreditCardUpdateParams: t.Object({ card_id: t.String() }),
  UserCreditCardUpdateResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  UserCreditCardDeleteParams: t.Object({ card_id: t.String() }),
  UserCreditCardDeleteResponse410: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('retired_api_endpoint', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'retired_api_endpoint: This endpoint has been removed.',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
} as const

export type CardModel = { [k in keyof typeof CardModel]: UnwrapSchema<(typeof CardModel)[k]> }
