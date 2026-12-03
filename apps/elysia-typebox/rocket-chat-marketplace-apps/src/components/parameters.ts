import { t } from 'elysia'

export const AuthTokenParamsSchema = t.String()

export const UserIdParamsSchema = t.String()

export const OffsetParamsSchema = t.Number({ example: 50 })

export const CountParamsSchema = t.Number({ example: 10 })

export const SortParamsSchema = t.String()

export const StartDateParamsSchema = t.String({ example: '2025-05-25T06:06:45.954Z' })

export const EndDateParamsSchema = t.String({ example: '2025-05-25T06:06:45.954Z' })

export const MethodParamsSchema = t.String({ example: 'app:construct' })

export const LogLevelParamsSchema = t.String({ example: '1' })
