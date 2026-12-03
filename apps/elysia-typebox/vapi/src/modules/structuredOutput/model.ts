import { t, type UnwrapSchema } from 'elysia'
import {
  StructuredOutputRerunResponseSchema,
  StructuredOutputRunPreviewResponseSchema,
  StructuredOutputRunResultSchema,
} from '../../components/schemas'

export const StructuredOutputModel = {
  StructuredOutputController_findAllQuery: t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    page: t.Optional(t.Number({ minimum: 1 })),
    sortOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'duration', 'cost'], { default: undefined })),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  StructuredOutputController_findOneParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  StructuredOutputController_removeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  StructuredOutputController_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  StructuredOutputController_updateQuery: t.Object({ schemaOverride: t.String() }),
  StructuredOutputController_runResponse200: t.Union([
    t.Intersect(
      [
        StructuredOutputRunPreviewResponseSchema,
        t.Record(t.String(), StructuredOutputRunResultSchema),
      ],
      { title: 'StructuredOutputRunPreviewResponse' },
    ),
    StructuredOutputRerunResponseSchema,
  ]),
  StructuredOutputController_runResponse201: t.Object({}),
} as const

export type StructuredOutputModel = {
  [k in keyof typeof StructuredOutputModel]: UnwrapSchema<(typeof StructuredOutputModel)[k]>
}
