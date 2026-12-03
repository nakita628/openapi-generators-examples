import { t, type UnwrapSchema } from 'elysia'
import {
  IndieAuthResponseSchema,
  IndieAuthServerProfileResponseSchema,
} from '../../components/schemas'

export const AuthModel = {
  StartIndieAuthFlowQuery: t.Object({ accessToken: t.String() }),
  StartIndieAuthFlowBody: t.Object({ authHost: t.Optional(t.String()) }),
  StartIndieAuthFlowResponse200: t.Object({ redirect: t.Optional(t.String({ format: 'url' })) }),
  HandleIndieAuthRedirectQuery: t.Object({ state: t.String() }),
  HandleIndieAuthEndpointGetQuery: t.Object({
    client_id: t.String(),
    redirect_uri: t.String(),
    code_challenge: t.String(),
    state: t.String(),
  }),
  HandleIndieAuthEndpointPostBody: t.Object({
    code: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String()),
    client_id: t.Optional(t.String()),
    codeVerifier: t.Optional(t.String()),
  }),
  HandleIndieAuthEndpointPostResponse200: t.Union([
    IndieAuthResponseSchema,
    IndieAuthServerProfileResponseSchema,
  ]),
  RegisterFediverseOTPRequestQuery: t.Object({ accessToken: t.String() }),
  RegisterFediverseOTPRequestBody: t.Object({ account: t.Optional(t.String()) }),
  VerifyFediverseOTPRequestBody: t.Object({ code: t.Optional(t.String()) }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
