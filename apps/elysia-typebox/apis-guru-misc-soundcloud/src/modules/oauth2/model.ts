import { t, type UnwrapSchema } from 'elysia'
import {
  AuthorizationCodeSchema,
  ErrorSchema,
  PasswordSchema,
  RefreshTokenSchema,
} from '../../components/schemas'

export const Oauth2Model = {
  postOauth2TokenBody: t.Union([AuthorizationCodeSchema, RefreshTokenSchema, PasswordSchema]),
  postOauth2TokenResponse400: ErrorSchema,
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
