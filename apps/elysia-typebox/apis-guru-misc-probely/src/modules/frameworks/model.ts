import { t, type UnwrapSchema } from 'elysia'
import {
  FrameworkSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../../components/schemas'

export const FrameworksModel = {
  getFrameworksQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ordering: t.Optional(t.String({ example: '-changed' })),
    search: t.Optional(t.String()),
  }),
  getFrameworksResponse200: t.Object({
    count: t.Optional(PaginationCountSchema),
    length: t.Optional(PaginationLengthSchema),
    page: t.Optional(PaginationPageSchema),
    page_total: t.Optional(PaginationPageTotalSchema),
    results: t.Optional(t.Array(FrameworkSchema, { description: 'Framework objects' })),
  }),
  getFrameworksResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getFrameworksByIdParams: t.Object({
    id: t.Readonly(
      t.String({ example: 'jMXUw-BE_2vd', description: 'Object id.', readOnly: true }),
    ),
  }),
  getFrameworksByIdResponse401: t.Object(
    { detail: t.Optional(t.String()) },
    { example: { detail: 'Authentication credentials were not provided.' } },
  ),
  getFrameworksByIdResponse404: t.Object({
    detail: t.Optional(t.String({ description: 'Not found.' })),
  }),
} as const

export type FrameworksModel = {
  [k in keyof typeof FrameworksModel]: UnwrapSchema<(typeof FrameworksModel)[k]>
}
