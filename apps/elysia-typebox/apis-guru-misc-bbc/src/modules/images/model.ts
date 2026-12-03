import { t, type UnwrapSchema } from 'elysia'

export const ImagesModel = {
  listImagesQuery: t.Object({
    sort: t.Optional(t.UnionEnum(['group_position', 'pid'], { default: undefined })),
    sort_direction: t.Optional(t.UnionEnum(['ascending', 'descending'], { default: undefined })),
    group: t.Optional(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    image_type: t.Optional(
      t.Array(
        t.UnionEnum(['standard', 'podcast', 'store', 'portrait', 'letterbox'], {
          default: undefined,
        }),
      ),
    ),
    is_alternate_image_for: t.Optional(
      t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
    ),
    is_image_for: t.Optional(
      t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 }),
    ),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 10 })),
    partner_id: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    partner_pid: t.Optional(
      t.Array(
        t.String({
          pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$',
          minLength: 8,
          default: 's0000001',
        }),
      ),
    ),
    pid: t.Optional(
      t.Array(t.String({ pattern: '^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$', minLength: 8 })),
    ),
    q: t.Optional(t.String()),
    embargoed: t.Optional(t.UnionEnum(['include', 'exclude', 'only'], { default: undefined })),
  }),
} as const

export type ImagesModel = { [k in keyof typeof ImagesModel]: UnwrapSchema<(typeof ImagesModel)[k]> }
