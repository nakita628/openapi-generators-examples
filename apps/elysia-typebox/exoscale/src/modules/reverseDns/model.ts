import { t, type UnwrapSchema } from 'elysia'

export const ReverseDnsModel = {
  getReverseDnsElasticIpParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateReverseDnsElasticIpParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateReverseDnsElasticIpBody: t.Object({
    'domain-name': t.Optional(t.String({ minLength: 1, maxLength: 253 })),
  }),
  deleteReverseDnsElasticIpParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getReverseDnsInstanceParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateReverseDnsInstanceParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateReverseDnsInstanceBody: t.Object({
    'domain-name': t.Optional(t.String({ minLength: 1, maxLength: 253 })),
  }),
  deleteReverseDnsInstanceParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type ReverseDnsModel = {
  [k in keyof typeof ReverseDnsModel]: UnwrapSchema<(typeof ReverseDnsModel)[k]>
}
