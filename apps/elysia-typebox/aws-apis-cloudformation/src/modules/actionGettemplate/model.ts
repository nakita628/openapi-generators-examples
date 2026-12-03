import { t, type UnwrapSchema } from 'elysia'

export const ActionGettemplateModel = {
  GET_GetTemplateQuery: t.Object({
    StackName: t.Optional(t.String()),
    ChangeSetName: t.Optional(
      t.String({
        pattern: '[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:/]*',
        minLength: 1,
        maxLength: 1600,
      }),
    ),
    TemplateStage: t.Optional(t.UnionEnum(['Original', 'Processed'], { default: undefined })),
    Action: t.Literal('GetTemplate'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_GetTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetTemplateQuery: t.Object({
    Action: t.Literal('GetTemplate'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_GetTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGettemplateModel = {
  [k in keyof typeof ActionGettemplateModel]: UnwrapSchema<(typeof ActionGettemplateModel)[k]>
}
