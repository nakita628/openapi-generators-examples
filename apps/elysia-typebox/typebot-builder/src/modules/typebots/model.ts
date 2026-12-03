import { t, type UnwrapSchema } from 'elysia'

export const TypebotsModel = {
  resultsGetResultBlockFileParams: t.Object({
    typebotId: t.String(),
    resultId: t.String(),
    blockId: t.String(),
    fileName: t.String(),
  }),
  resultsGetResultBlockFileResponse400: t.Union([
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
  resultsGetResultBlockFileResponse401: t.Union([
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
  resultsGetResultBlockFileResponse403: t.Union([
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
  resultsGetResultBlockFileResponse404: t.Union([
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
  resultsGetResultBlockFileResponse500: t.Union([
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
  whatsAppGetWhatsAppMediaParams: t.Object({ typebotId: t.String(), mediaId: t.String() }),
  whatsAppGetWhatsAppMediaResponse400: t.Union([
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
  whatsAppGetWhatsAppMediaResponse401: t.Union([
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
  whatsAppGetWhatsAppMediaResponse403: t.Union([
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
  whatsAppGetWhatsAppMediaResponse404: t.Union([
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
  whatsAppGetWhatsAppMediaResponse500: t.Union([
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
  whatsAppGetWhatsAppMediaPreviewParams: t.Object({ typebotId: t.String(), mediaId: t.String() }),
  whatsAppGetWhatsAppMediaPreviewResponse400: t.Union([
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
  whatsAppGetWhatsAppMediaPreviewResponse401: t.Union([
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
  whatsAppGetWhatsAppMediaPreviewResponse403: t.Union([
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
  whatsAppGetWhatsAppMediaPreviewResponse404: t.Union([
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
  whatsAppGetWhatsAppMediaPreviewResponse500: t.Union([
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

export type TypebotsModel = {
  [k in keyof typeof TypebotsModel]: UnwrapSchema<(typeof TypebotsModel)[k]>
}
