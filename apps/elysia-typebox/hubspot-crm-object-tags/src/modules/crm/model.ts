import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmObjectTags202609ObjectTypeIdParams: t.Object({ objectTypeId: t.String({ example: null }) }),
  postCrmObjectTags202609ObjectTypeIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
  }),
  getCrmObjectTags202609ObjectTypeIdTagIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  putCrmObjectTags202609ObjectTypeIdTagIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  deleteCrmObjectTags202609ObjectTypeIdTagIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  patchCrmObjectTags202609ObjectTypeIdTagIdParams: t.Object({
    objectTypeId: t.String({ example: null }),
    tagId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
