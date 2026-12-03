import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ExudeBeanSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String),
  links: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ExudeBean = Schema.Schema.Type<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = Schema.Struct({ data: Schema.optionalKey(Schema.String) })

export type ExudeResponseBean = Schema.Schema.Type<typeof ExudeResponseBeanSchema>

export const postExudeTypeDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.String),
      links: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExudeResponseBeanSchema),
})

export const postExudeTypeFileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(ExudeResponseBeanSchema),
})
