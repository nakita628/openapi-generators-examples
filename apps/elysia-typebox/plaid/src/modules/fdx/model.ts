import { t, type UnwrapSchema } from 'elysia'

export const FdxModel = {
  fdxConsentsListQuery: t.Object({
    customerId: t.String(),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'REVOKED', 'EXPIRED'], {
        title: 'FDX Consent Grant Status',
        description: 'Current status of a consent grant. One of `ACTIVE`, `REVOKED`, `EXPIRED`.',
        default: undefined,
      }),
    ),
  }),
  fdxConsentsRevocationGetParams: t.Object({ consentId: t.String() }),
  fdxConsentsRevokeParams: t.Object({ consentId: t.String() }),
  fdxConsentsGetParams: t.Object({ consentId: t.String() }),
  getRecipientParams: t.Object({ recipientId: t.String() }),
  getRecipientHeaders: t.Object({ 'oauth-state-id': t.Optional(t.String()) }),
} as const

export type FdxModel = { [k in keyof typeof FdxModel]: UnwrapSchema<(typeof FdxModel)[k]> }
