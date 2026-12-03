import { t, type UnwrapSchema } from 'elysia'

export const BlocklistIdentifiersModel = {
  CreateBlocklistIdentifierBody: t.Object(
    {
      identifier: t.String({
        description:
          'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      }),
    },
    { additionalProperties: false },
  ),
  DeleteBlocklistIdentifierParams: t.Object({ identifier_id: t.String() }),
} as const

export type BlocklistIdentifiersModel = {
  [k in keyof typeof BlocklistIdentifiersModel]: UnwrapSchema<(typeof BlocklistIdentifiersModel)[k]>
}
