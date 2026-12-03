import { t } from 'elysia'

export const CreatedByParamsSchema = t.Array(t.String())

export const EventsAfterParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const KindParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const NamespaceParamsSchema = t.String()

export const NameParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const OrderParamsSchema = t.Array(t.String())

export const StatusParamsSchema = t.Array(t.String())

export const TaskIdParamsSchema = t.String()
