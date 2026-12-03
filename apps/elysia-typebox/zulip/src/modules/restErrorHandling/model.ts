import { t, type UnwrapSchema } from 'elysia'
import {
  IncompatibleParametersErrorSchema,
  InvalidApiKeyErrorSchema,
  MissingArgumentErrorSchema,
  RateLimitedErrorSchema,
  RealmDeactivatedErrorSchema,
  UserDeactivatedErrorSchema,
  UserNotAuthorizedErrorSchema,
} from '../../components/schemas'

export const RestErrorHandlingModel = {
  restErrorHandlingResponse400: t.Union([
    InvalidApiKeyErrorSchema,
    MissingArgumentErrorSchema,
    IncompatibleParametersErrorSchema,
    UserNotAuthorizedErrorSchema,
  ]),
  restErrorHandlingResponse401: t.Union([UserDeactivatedErrorSchema, RealmDeactivatedErrorSchema]),
  restErrorHandlingResponse429: RateLimitedErrorSchema,
} as const

export type RestErrorHandlingModel = {
  [k in keyof typeof RestErrorHandlingModel]: UnwrapSchema<(typeof RestErrorHandlingModel)[k]>
}
