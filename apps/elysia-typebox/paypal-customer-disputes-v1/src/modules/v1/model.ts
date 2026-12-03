import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  disputesListQuery: t.Object({
    start_time: t.Optional(
      t.String({
        pattern:
          '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
        minLength: 20,
        maxLength: 64,
        default: 'Current date and time',
      }),
    ),
    disputed_transaction_id: t.Optional(
      t.String({ pattern: '^[0-9A-Z_]+$', minLength: 1, maxLength: 255 }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 50, default: 10 })),
    next_page_token: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9+\\/=]+$',
        minLength: 1,
        maxLength: 255,
        default: 'The first page of data',
      }),
    ),
    dispute_state: t.Optional(t.String({ pattern: '^[0-9A-Z_]+$', minLength: 1, maxLength: 2000 })),
    update_time_before: t.Optional(
      t.String({
        pattern:
          '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
        minLength: 20,
        maxLength: 64,
      }),
    ),
    update_time_after: t.Optional(
      t.String({
        pattern:
          '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
        minLength: 20,
        maxLength: 64,
      }),
    ),
  }),
  disputesGetParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesPatchParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesProvideEvidenceParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesProvideEvidenceBody: t.Form({
    'evidence-file': t.Optional(t.File({ description: 'A file with evidence.' })),
  }),
  disputesAppealParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesAppealBody: t.Form({
    'evidence-file': t.Optional(t.File({ description: 'A file with evidence.' })),
  }),
  disputesAcceptClaimParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesAcceptClaimBody: t.Form({
    'accept-claim-document': t.Optional(t.File({ description: 'A file with evidence.' })),
  }),
  disputesAdjudicateParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesRequireEvidenceParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesEscalateParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesSendMessageParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesSendMessageBody: t.Form({
    message_document: t.Optional(
      t.File({ description: 'A file that contains any additional info about the message posted.' }),
    ),
  }),
  disputesMakeOfferParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesAcceptOfferParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesDenyOfferParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesAcknowledgeReturnItemParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesAcknowledgeReturnItemBody: t.Form({
    acknowledgement_document: t.Optional(t.File({ description: 'A file with evidence.' })),
  }),
  disputesProvideSupportingInfoParams: t.Object({
    id: t.String({ pattern: '^[A-Za-z0-9-]+$', minLength: 1, maxLength: 255 }),
  }),
  disputesProvideSupportingInfoBody: t.Form({
    'supporting document': t.Optional(t.File({ description: 'A file with evidence.' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
