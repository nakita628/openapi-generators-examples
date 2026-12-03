import { t } from 'elysia'

export const AllParamsSchema = t.Boolean()

export const DeviceIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const DeviceIdArrayParamsSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const EntityIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FromTimeParamsSchema = t.Date()

export const GroupIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const GroupIdArrayParamsSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const RefreshParamsSchema = t.Boolean()

export const ToTimeParamsSchema = t.Date()

export const UserIdParamsSchema = t.Integer({ maximum: 9007199254740991 })
