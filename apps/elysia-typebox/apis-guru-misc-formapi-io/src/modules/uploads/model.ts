import { t, type UnwrapSchema } from 'elysia'

export const UploadsModel = {
  getPresignUrlResponse200: t.Object(
    {
      fields: t.Object(
        {
          key: t.String(),
          policy: t.String(),
          'x-amz-algorithm': t.String(),
          'x-amz-credential': t.String(),
          'x-amz-date': t.String(),
          'x-amz-signature': t.String(),
        },
        { additionalProperties: false },
      ),
      headers: t.Object({}),
      method: t.Optional(t.Literal('post')),
      url: t.String(),
    },
    { additionalProperties: false, title: 'upload_presign' },
  ),
} as const

export type UploadsModel = {
  [k in keyof typeof UploadsModel]: UnwrapSchema<(typeof UploadsModel)[k]>
}
