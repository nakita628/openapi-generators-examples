import { t, type UnwrapSchema } from 'elysia'
import { SshKeyDetailSchema } from '../../components/schemas'

export const SshModel = {
  GetAllSshKeysQuery: t.Object({
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to skip in the resultset.',
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      }),
    ),
  }),
  GetAllSshKeysResponse200: t.Array(SshKeyDetailSchema),
} as const

export type SshModel = { [k in keyof typeof SshModel]: UnwrapSchema<(typeof SshModel)[k]> }
