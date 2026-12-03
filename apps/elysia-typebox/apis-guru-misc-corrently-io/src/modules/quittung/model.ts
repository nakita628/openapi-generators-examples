import { t, type UnwrapSchema } from 'elysia'

export const QuittungModel = {
  quittungComitBody: t.Object({ account: t.Optional(t.String()) }),
  quittungComitResponse200: t.String({
    description:
      'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
  }),
  quittungCreateBody: t.Object({ email: t.Optional(t.String()) }),
  quittungCreateResponse200: t.String({
    description:
      "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
  }),
  quittungPrepareBody: t.Object({ account: t.Optional(t.String()) }),
  quittungPrepareResponse200: t.String({
    description: 'All collected values for an account (eq. session).',
  }),
  quittungTSEQuery: t.Object({ account: t.Optional(t.String()) }),
  quittungTSEResponse200: t.Object({
    data: t.Optional(t.Unknown()),
    publickey: t.Optional(t.String({ description: 'Public Key of TSE' })),
    raw: t.Optional(
      t.String({ description: 'Datastring of JSON Object as it got used to create signature.' }),
    ),
    signature: t.Optional(
      t.String({
        description: 'Resulting signature by signing raw datastring using private key of TSE.',
      }),
    ),
  }),
  quittungTSEDataQuery: t.Object({ account: t.Optional(t.String()) }),
  quittungTSEsignatureQuery: t.Object({ account: t.Optional(t.String()) }),
  quittungZugferdQuery: t.Object({ account: t.Optional(t.String()) }),
} as const

export type QuittungModel = {
  [k in keyof typeof QuittungModel]: UnwrapSchema<(typeof QuittungModel)[k]>
}
