import { t, type UnwrapSchema } from 'elysia'
import {
  CallRequestPayloadSchema,
  CallResponsePayloadSchema,
  CallTerminateRequestPayloadSchema,
  CallTerminateResponsePayloadSchema,
} from '../../components/schemas'

export const CallsModel = {
  manageCallsParams: t.Object({
    Version: t.String({ example: 'v21.0' }),
    'Phone-Number-ID': t.String({ example: '102290129340398' }),
  }),
  manageCallsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  manageCallsBody: t.Union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
  manageCallsResponse200: t.Union([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]),
} as const

export type CallsModel = { [k in keyof typeof CallsModel]: UnwrapSchema<(typeof CallsModel)[k]> }
