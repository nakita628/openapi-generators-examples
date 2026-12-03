import { t, type UnwrapSchema } from 'elysia'
import { EntityReferenceSchema, PaginationSchema, TagSchema } from '../../components/schemas'

export const TagsModel = {
  getEntityTypeByIdTagsParams: t.Object({
    entity_type: t.UnionEnum(['users', 'teams', 'escalation_policies'], { default: undefined }),
    id: t.String(),
  }),
  getEntityTypeByIdTagsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  getEntityTypeByIdTagsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getEntityTypeByIdTagsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ tags: t.Array(TagSchema) }),
  ]),
  getEntityTypeByIdTagsResponse401: t.Unknown(),
  getEntityTypeByIdTagsResponse403: t.Unknown(),
  getEntityTypeByIdTagsResponse429: t.Unknown(),
  listTagsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    query: t.Optional(t.String()),
  }),
  listTagsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listTagsResponse200: t.Intersect([PaginationSchema, t.Object({ tags: t.Array(TagSchema) })]),
  listTagsResponse401: t.Unknown(),
  listTagsResponse403: t.Unknown(),
  listTagsResponse429: t.Unknown(),
  createTagsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  createTagsBody: t.Object({ tag: TagSchema }),
  createTagsResponse201: t.Object({ tag: TagSchema }),
  createTagsResponse400: t.Unknown(),
  createTagsResponse401: t.Unknown(),
  createTagsResponse403: t.Unknown(),
  createTagsResponse429: t.Unknown(),
  getTagParams: t.Object({ id: t.String() }),
  getTagHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getTagResponse200: t.Object({ tag: TagSchema }),
  getTagResponse401: t.Unknown(),
  getTagResponse403: t.Unknown(),
  getTagResponse404: t.Unknown(),
  getTagResponse429: t.Unknown(),
  deleteTagParams: t.Object({ id: t.String() }),
  deleteTagHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteTagResponse401: t.Unknown(),
  deleteTagResponse403: t.Unknown(),
  deleteTagResponse429: t.Unknown(),
  getTagsByEntityTypeParams: t.Object({
    id: t.String(),
    entity_type: t.UnionEnum(['users', 'teams', 'escalation_policies'], { default: undefined }),
  }),
  getTagsByEntityTypeQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
  }),
  getTagsByEntityTypeHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getTagsByEntityTypeResponse200: t.Intersect([
    PaginationSchema,
    t.Object({
      users: t.Optional(t.Array(EntityReferenceSchema)),
      teams: t.Optional(t.Array(EntityReferenceSchema)),
      escalation_policies: t.Optional(t.Array(EntityReferenceSchema)),
    }),
  ]),
  getTagsByEntityTypeResponse401: t.Unknown(),
  getTagsByEntityTypeResponse403: t.Unknown(),
  getTagsByEntityTypeResponse429: t.Unknown(),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
