import { t } from 'elysia'
import { RootSchema } from './schemas'

export const StateIdParamsSchema = t.String()

export const BlockIdParamsSchema = t.String()

export const BlockRootParamsSchema = RootSchema

export const SkipRandaoVerificationParamsSchema = t.String({ minLength: 0, maxLength: 0 })
