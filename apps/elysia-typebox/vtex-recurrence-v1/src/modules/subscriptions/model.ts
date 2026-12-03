import { t, type UnwrapSchema } from 'elysia'
import {
  AddrecurrenceitemRequestSchema,
  ReindexrecurrenceRequestSchema,
} from '../../components/schemas'

export const SubscriptionsModel = {
  GetRecurrencebyemailQuery: t.Object({
    email: t.Optional(t.String({ example: '{{email}}' })),
    cycleStatus: t.Optional(t.String({ example: '{{cycleStatus}}' })),
  }),
  GetRecurrencebyemailHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdaterecurrenceHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetselfrecurrenceHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetrecurrencesettingsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdaterecurrencesettingsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetRecurrencebyrecurrenceIdParams: t.Object({ recurrenceId: t.String() }),
  GetRecurrencebyrecurrenceIdHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdatepartialrecurrenceParams: t.Object({ recurrenceId: t.String() }),
  UpdatepartialrecurrenceHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetrecurrenceaddressesParams: t.Object({ recurrenceId: t.String() }),
  GetrecurrenceaddressesHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  AddrecurrenceitemParams: t.Object({ recurrenceId: t.String() }),
  AddrecurrenceitemHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  AddrecurrenceitemBody: t.Array(AddrecurrenceitemRequestSchema, { description: '' }),
  ReindexrecurrenceParams: t.Object({ recurrenceId: t.String() }),
  ReindexrecurrenceHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  ReindexrecurrenceBody: t.Array(ReindexrecurrenceRequestSchema, { description: '' }),
  GetpaymentaccountsParams: t.Object({ recurrenceId: t.String() }),
  GetpaymentaccountsHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
} as const

export type SubscriptionsModel = {
  [k in keyof typeof SubscriptionsModel]: UnwrapSchema<(typeof SubscriptionsModel)[k]>
}
