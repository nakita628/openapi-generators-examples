import { t, type UnwrapSchema } from 'elysia'
import { AttributeSchema, AttributeRestSearchListSchema } from '../../components/schemas'

export const AttributesModel = {
  restSearchAttributesResponse200: t.Object({
    response: t.Optional(t.Object({ Attribute: t.Optional(AttributeRestSearchListSchema) })),
  }),
  addAttributeParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  addAttributeResponse200: t.Object({ Attribute: t.Optional(AttributeSchema) }),
  editAttributeParams: t.Object({
    attributeId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editAttributeResponse200: t.Object({ Attribute: t.Optional(AttributeSchema) }),
  deleteAttributeParams: t.Object({
    attributeId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteAttributeResponse200: t.Object({
    message: t.Optional(t.String({ example: 'Attribute deleted.' })),
  }),
  restoreAttributeParams: t.Object({
    attributeId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  restoreAttributeResponse200: t.Object({ Attribute: t.Optional(AttributeSchema) }),
  tagAttributeParams: t.Object({
    attributeId: t.String(),
    tagId: t.String(),
    local: t
      .Transform(
        t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
      )
      .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  tagAttributeBody: t.Object({
    attribute: t.Optional(
      t.String({ example: '12', description: 'Attribute ID when path param id is not set' }),
    ),
    attribute_ids: t.Optional(
      t.String({
        example: '["1","2"]',
        description: "JSON encoded array of attribute IDs when id is 'selected'",
      }),
    ),
    tag: t.Optional(
      t.String({
        example: '["tag","1","collection_1"]',
        description:
          "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
      }),
    ),
  }),
  tagAttributeResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({ description: '`true` if the tag was successfully added, `false` if it failed' }),
    ),
    success: t.Optional(
      t.Union([
        t.String({
          example: 'Tag added.',
          description: 'Present if the tag was successfully added',
        }),
        t.Null(),
      ]),
    ),
    check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
    errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
  }),
  untagAttributeParams: t.Object({
    attributeId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    tagId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  untagAttributeResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: '`true` if the tag was successfully removed, `false` if it failed',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.String({
          example: 'Tag removed.',
          description: 'Present if the tag was successfully added',
        }),
        t.Null(),
      ]),
    ),
    check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
    errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
  }),
  getAttributeByIdParams: t.Object({
    attributeId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getAttributeByIdResponse200: t.Object({ Attribute: t.Optional(AttributeSchema) }),
  getAttributeByB64ValueParams: t.Object({
    base64Value: t.String({ format: 'byte', example: 'MTkyLjE2OC4xLjE=' }),
  }),
  getAttributeByB64ValueResponse200: t.Array(AttributeSchema),
  getAttributeStatisticsParams: t.Object({
    context: t.UnionEnum(['type', 'category'], { default: 'type' }),
    percentage: t.Integer({ maximum: 9007199254740991 }),
  }),
  enrichAttributeParams: t.Object({
    attributeId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  enrichAttributeResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({ description: 'Present and `true` if the attribute was successfully enriched.' }),
    ),
    success: t.Optional(t.Boolean({ description: 'Status message of the operation.' })),
    name: t.Optional(t.String({ example: 'Job queued (job ID: 1).' })),
    message: t.Optional(t.String({ example: 'Job queued (job ID: 1).' })),
    url: t.Optional(t.String({ example: '/attributes/enrich/1' })),
  }),
} as const

export type AttributesModel = {
  [k in keyof typeof AttributesModel]: UnwrapSchema<(typeof AttributesModel)[k]>
}
