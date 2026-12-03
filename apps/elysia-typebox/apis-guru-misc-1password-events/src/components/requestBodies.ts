import { t } from 'elysia'
import { CursorSchema, ResetCursorSchema } from './schemas'

export const CursorRequestRequestBodySchema = t.Union([CursorSchema, ResetCursorSchema])

export const ItemUsagesRequestRequestBodySchema = t.Unknown()

export const SignInAttemptsRequestRequestBodySchema = t.Unknown()
