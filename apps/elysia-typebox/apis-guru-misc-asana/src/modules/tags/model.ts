import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  TagCompactSchema,
  TagRequestSchema,
  TagResponseSchema,
  TaskCompactSchema,
} from '../../components/schemas'

export const TagsModel = {
  getTagsQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
  }),
  getTagsResponse200: t.Object({ data: t.Optional(t.Array(TagCompactSchema)) }),
  createTagQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  createTagBody: t.Object({ data: t.Optional(TagRequestSchema) }),
  createTagResponse201: t.Object({ data: t.Optional(TagResponseSchema) }),
  getTagParams: t.Object({ tag_gid: t.String() }),
  getTagQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getTagResponse200: t.Object({ data: t.Optional(TagResponseSchema) }),
  updateTagParams: t.Object({ tag_gid: t.String() }),
  updateTagQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  updateTagResponse200: t.Object({ data: t.Optional(TagResponseSchema) }),
  deleteTagParams: t.Object({ tag_gid: t.String() }),
  deleteTagQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  deleteTagResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  getTasksForTagParams: t.Object({ tag_gid: t.String() }),
  getTasksForTagQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getTasksForTagResponse200: t.Object({ data: t.Optional(t.Array(TaskCompactSchema)) }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
