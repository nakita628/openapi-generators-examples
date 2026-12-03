import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getTicketsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(
        [
          'A_RECORD',
          'CHILD_ABUSE',
          'CONTENT',
          'FRAUD_WIRE',
          'IP_BLOCK',
          'MALWARE',
          'NETWORK_ABUSE',
          'PHISHING',
          'SPAM',
        ],
        { default: undefined },
      ),
    ),
    closed: t.Optional(t.Boolean({ default: false })),
    sourceDomainOrIp: t.Optional(t.String()),
    target: t.Optional(t.String()),
    createdStart: t.Optional(t.String()),
    createdEnd: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'integer-positive', maximum: 100, default: 100 })),
    offset: t.Optional(
      t.Integer({ format: 'integer-positive', maximum: 9007199254740991, default: 0 }),
    ),
  }),
  getTicketInfoParams: t.Object({ ticketId: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
