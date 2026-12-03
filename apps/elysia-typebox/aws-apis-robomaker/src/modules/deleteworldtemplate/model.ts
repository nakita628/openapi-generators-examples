import { t, type UnwrapSchema } from 'elysia'

export const DeleteworldtemplateModel = {
  DeleteWorldTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteWorldTemplateBody: t.Object({
    template: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (arn) of the world template you want to delete.',
    }),
  }),
} as const

export type DeleteworldtemplateModel = {
  [k in keyof typeof DeleteworldtemplateModel]: UnwrapSchema<(typeof DeleteworldtemplateModel)[k]>
}
