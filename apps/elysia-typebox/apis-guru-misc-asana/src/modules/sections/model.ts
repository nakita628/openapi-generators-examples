import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  TaskCompactSchema,
} from '../../components/schemas'

export const SectionsModel = {
  getSectionParams: t.Object({ section_gid: t.String() }),
  getSectionQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getSectionResponse200: t.Object({ data: t.Optional(SectionResponseSchema) }),
  updateSectionParams: t.Object({ section_gid: t.String() }),
  updateSectionQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  updateSectionBody: t.Object({ data: t.Optional(SectionRequestSchema) }),
  updateSectionResponse200: t.Object({ data: t.Optional(SectionResponseSchema) }),
  deleteSectionParams: t.Object({ section_gid: t.String() }),
  deleteSectionQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteSectionResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  addTaskForSectionParams: t.Object({ section_gid: t.String() }),
  addTaskForSectionQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  addTaskForSectionBody: t.Object({ data: t.Optional(SectionTaskInsertRequestSchema) }),
  addTaskForSectionResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getTasksForSectionParams: t.Object({ section_gid: t.String() }),
  getTasksForSectionQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getTasksForSectionResponse200: t.Object({ data: t.Optional(t.Array(TaskCompactSchema)) }),
} as const

export type SectionsModel = {
  [k in keyof typeof SectionsModel]: UnwrapSchema<(typeof SectionsModel)[k]>
}
