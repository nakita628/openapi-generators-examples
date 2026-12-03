import { t, type UnwrapSchema } from 'elysia'
import { PortainerCustomTemplateSchema } from '../../components/schemas'

export const CustomTemplatesModel = {
  CustomTemplateListQuery: t.Object({
    type: t.Array(t.UnionEnum([1, 2, 3], { default: undefined })),
    edge: t.Optional(t.Boolean()),
  }),
  CustomTemplateListResponse200: t.Array(PortainerCustomTemplateSchema),
  CustomTemplateInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  CustomTemplateUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  CustomTemplateDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  CustomTemplateFileParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  CustomTemplateGitFetchParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  CustomTemplateCreateFileBody: t.Form({
    Title: t.String({ description: 'Title of the template' }),
    Description: t.String({ description: 'Description of the template' }),
    Note: t.String({
      description: 'A note that will be displayed in the UI. Supports HTML content',
    }),
    Platform: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], {
            description: "Platform associated to the template (1 - 'linux', 2 - 'windows')",
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    Type: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
          t.UnionEnum([1, 2, 3], {
            description: 'Type of created stack (1 - swarm, 2 - compose, 3 - kubernetes)',
            default: undefined,
          }),
        ]),
      )
      .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    File: t.File({ description: 'File' }),
    Logo: t.Optional(t.String({ description: "URL of the template's logo" })),
    Variables: t.Optional(t.String({ description: 'A json array of variables definitions' })),
  }),
} as const

export type CustomTemplatesModel = {
  [k in keyof typeof CustomTemplatesModel]: UnwrapSchema<(typeof CustomTemplatesModel)[k]>
}
