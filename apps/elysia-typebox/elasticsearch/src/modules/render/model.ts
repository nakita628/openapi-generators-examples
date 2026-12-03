import { t, type UnwrapSchema } from 'elysia'
import { TypesIdSchema, TypesScriptSourceSchema } from '../../components/schemas'

export const RenderModel = {
  renderSearchTemplateBody: t.Object({
    id: t.Optional(TypesIdSchema),
    file: t.Optional(t.String()),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  renderSearchTemplateResponse200: t.Object({
    template_output: t.Record(t.String(), t.Object({})),
  }),
  renderSearchTemplate1Body: t.Object({
    id: t.Optional(TypesIdSchema),
    file: t.Optional(t.String()),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  renderSearchTemplate1Response200: t.Object({
    template_output: t.Record(t.String(), t.Object({})),
  }),
  renderSearchTemplate2Params: t.Object({ id: t.String() }),
  renderSearchTemplate2Body: t.Object({
    id: t.Optional(TypesIdSchema),
    file: t.Optional(t.String()),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  renderSearchTemplate2Response200: t.Object({
    template_output: t.Record(t.String(), t.Object({})),
  }),
  renderSearchTemplate3Params: t.Object({ id: t.String() }),
  renderSearchTemplate3Body: t.Object({
    id: t.Optional(TypesIdSchema),
    file: t.Optional(t.String()),
    params: t.Optional(
      t.Record(t.String(), t.Object({}), {
        description:
          'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
      }),
    ),
    source: t.Optional(TypesScriptSourceSchema),
  }),
  renderSearchTemplate3Response200: t.Object({
    template_output: t.Record(t.String(), t.Object({})),
  }),
} as const

export type RenderModel = { [k in keyof typeof RenderModel]: UnwrapSchema<(typeof RenderModel)[k]> }
