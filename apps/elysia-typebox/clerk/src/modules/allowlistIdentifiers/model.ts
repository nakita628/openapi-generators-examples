import { t, type UnwrapSchema } from 'elysia'
import { AllowlistIdentifierSchema } from '../../components/schemas'

export const AllowlistIdentifiersModel = {
  ListAllowlistIdentifiersQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  ListAllowlistIdentifiersResponse200: t.Array(AllowlistIdentifierSchema),
  CreateAllowlistIdentifierBody: t.Object(
    {
      identifier: t.String({
        description:
          'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      }),
      notify: t.Optional(
        t.Boolean({
          description:
            'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  DeleteAllowlistIdentifierParams: t.Object({ identifier_id: t.String() }),
} as const

export type AllowlistIdentifiersModel = {
  [k in keyof typeof AllowlistIdentifiersModel]: UnwrapSchema<(typeof AllowlistIdentifiersModel)[k]>
}
