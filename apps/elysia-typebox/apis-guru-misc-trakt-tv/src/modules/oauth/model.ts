import { t, type UnwrapSchema } from 'elysia'

export const OauthModel = {
  AuthorizeApplicationQuery: t.Object({
    response_type: t.String(),
    client_id: t.String(),
    redirect_uri: t.String(),
    state: t.Optional(t.String()),
  }),
  AuthorizeApplicationBody: t.String(),
  GenerateNewDeviceCodesBody: t.Object(
    { client_id: t.Optional(t.String()) },
    { example: { client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f' } },
  ),
  PollForTheAccessTokenBody: t.Object(
    {
      client_id: t.Optional(t.String()),
      client_secret: t.Optional(t.String()),
      code: t.Optional(t.String()),
    },
    {
      example: {
        client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
        client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
        code: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
      },
    },
  ),
  RevokeAnAccessTokenBody: t.Object(
    {
      client_id: t.Optional(t.String()),
      client_secret: t.Optional(t.String()),
      token: t.Optional(t.String()),
    },
    {
      example: {
        client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
        client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
        token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
      },
    },
  ),
  ExchangeRefreshTokenForAccessTokenBody: t.Object(
    {
      client_id: t.Optional(t.String()),
      client_secret: t.Optional(t.String()),
      grant_type: t.Optional(t.String()),
      redirect_uri: t.Optional(t.String()),
      refresh_token: t.Optional(t.String()),
    },
    {
      example: {
        client_id: '9b36d8c0db59eff5038aea7a417d73e69aea75b41aac771816d2ef1b3109cc2f',
        client_secret: 'd6ea27703957b69939b8104ed4524595e210cd2e79af587744a7eb6e58f5b3d2',
        grant_type: 'refresh_token',
        redirect_uri: 'urn:ietf:wg:oauth:2.0:oob',
        refresh_token: 'fd0847dbb559752d932dd3c1ac34ff98d27b11fe2fea5a864f44740cd7919ad0',
      },
    },
  ),
} as const

export type OauthModel = { [k in keyof typeof OauthModel]: UnwrapSchema<(typeof OauthModel)[k]> }
