import { t, type UnwrapSchema } from 'elysia'

export const CredentialsModel = {
  sheetsGetConsentUrlQuery: t.Object({
    redirectUrl: t.Optional(t.String()),
    workspaceId: t.String(),
    typebotId: t.Optional(t.String()),
    blockId: t.Optional(t.String()),
  }),
  sheetsGetConsentUrlResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsGetConsentUrlResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsGetConsentUrlResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsGetConsentUrlResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsGetConsentUrlResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsHandleCallbackQuery: t.Object({ code: t.String(), state: t.String() }),
  sheetsHandleCallbackResponse400: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('BAD_REQUEST'),
      status: t.Literal(400),
      message: t.String({ default: 'Bad Request' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsHandleCallbackResponse401: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('UNAUTHORIZED'),
      status: t.Literal(401),
      message: t.String({ default: 'Unauthorized' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsHandleCallbackResponse403: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('FORBIDDEN'),
      status: t.Literal(403),
      message: t.String({ default: 'Forbidden' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsHandleCallbackResponse404: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('NOT_FOUND'),
      status: t.Literal(404),
      message: t.String({ default: 'Not Found' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
  sheetsHandleCallbackResponse500: t.Union([
    t.Object({
      defined: t.Literal(true),
      code: t.Literal('INTERNAL_SERVER_ERROR'),
      status: t.Literal(500),
      message: t.String({ default: 'Internal Server Error' }),
      data: t.Optional(t.Unknown()),
    }),
    t.Object({
      defined: t.Literal(false),
      code: t.String(),
      status: t.Number(),
      message: t.String(),
      data: t.Optional(t.Unknown()),
    }),
  ]),
} as const

export type CredentialsModel = {
  [k in keyof typeof CredentialsModel]: UnwrapSchema<(typeof CredentialsModel)[k]>
}
