import { t, type UnwrapSchema } from 'elysia'

export const ResendModel = {
  emailResendWebhookHeaders: t.Object({
    'svix-id': t.String(),
    'svix-timestamp': t.String(),
    'svix-signature': t.String(),
  }),
  emailResendWebhookBody: t.String(),
  emailResendWebhookResponse200: t.Object({ message: t.String() }),
  emailResendWebhookResponse400: t.Union([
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
  emailResendWebhookResponse401: t.Union([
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
  emailResendWebhookResponse403: t.Union([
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
  emailResendWebhookResponse404: t.Union([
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
  emailResendWebhookResponse500: t.Union([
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

export type ResendModel = { [k in keyof typeof ResendModel]: UnwrapSchema<(typeof ResendModel)[k]> }
