import { t } from 'elysia'

export const OptionalRoomIdParamsSchema = t.String()

export const OptionalRoomNameParamsSchema = t.String()

export const RoomIdParamsSchema = t.String()

export const OptionalUsernameParamsSchema = t.String()

export const AuthTokenParamsSchema = t.String()

export const UserIdParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CountParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SortParamsSchema = t.Unknown()

export const FilterNameParamsSchema = t.String()

export const FilterTypeGroupParamsSchema = t.String()
