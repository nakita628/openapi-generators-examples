import { t, type UnwrapSchema } from 'elysia'

export const MosaikModel = {
  doCreateBabelBoxBody: t.Record(t.String(), t.Object({})),
  replaceTokenAmountInputFieldsBody: t.Record(t.String(), t.Object({})),
  epConsolidateParams: t.Object({ p2pkaddress: t.String() }),
  getBurningTransactionParams: t.Object({ uuid: t.String() }),
  prepareTransactionBody: t.Record(t.String(), t.Object({})),
} as const

export type MosaikModel = { [k in keyof typeof MosaikModel]: UnwrapSchema<(typeof MosaikModel)[k]> }
