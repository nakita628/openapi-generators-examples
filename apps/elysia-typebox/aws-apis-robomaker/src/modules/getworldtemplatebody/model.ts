import { t, type UnwrapSchema } from 'elysia'

export const GetworldtemplatebodyModel = {
  GetWorldTemplateBodyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWorldTemplateBodyBody: t.Object({
    template: t.Optional(
      t.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The Amazon Resource Name (arn) of the world template.',
      }),
    ),
    generationJob: t.Optional(
      t.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The Amazon Resource Name (arn) of the world generator job.',
      }),
    ),
  }),
} as const

export type GetworldtemplatebodyModel = {
  [k in keyof typeof GetworldtemplatebodyModel]: UnwrapSchema<(typeof GetworldtemplatebodyModel)[k]>
}
