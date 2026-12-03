import { t, type UnwrapSchema } from 'elysia'
import { GeneralErrorSchema, LimitsUnsatisfiedResponseSchema } from '../../components/schemas'

export const UsersModel = {
  transferProjectsFromUserToOrgResponse406: t.Union([
    LimitsUnsatisfiedResponseSchema,
    GeneralErrorSchema,
  ]),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
