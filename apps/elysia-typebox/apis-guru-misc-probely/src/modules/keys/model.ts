import { t, type UnwrapSchema } from 'elysia'
import {
  KeySchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../../components/schemas'

export const KeysModel = {
  getKeysQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getKeysResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(KeySchema, { description: 'API key objects' })),
  }),
  getKeysResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getKeysResponse403: t.Object({ detail: t.Optional(t.String({ description: 'Error message.' })) }),
  postKeysResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  postKeysResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  getKeysByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getKeysByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getKeysByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
  deleteKeysByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  deleteKeysByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  deleteKeysByIdResponse403: t.Object({
    detail: t.Optional(t.String({ description: 'Error message.' })),
  }),
} as const

export type KeysModel = { [k in keyof typeof KeysModel]: UnwrapSchema<(typeof KeysModel)[k]> }
