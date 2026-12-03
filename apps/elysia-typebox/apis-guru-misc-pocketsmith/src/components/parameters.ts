import { t } from 'elysia'

export const EventIdParamsSchema = t.String()

export const ScenarioIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UserIdParamsSchema = t.Integer({ maximum: 9007199254740991 })
