import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ApplyYaraRuleSchema = Schema.Struct({
  error_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'error message, if YARA failed' }),
  ),
  is_success: Schema.Boolean.annotate({ description: 'is operation success' }),
  matched_yara_rules: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          rule: Schema.String.annotate({ description: 'matched rule' }),
          string_information: Schema.Array(Schema.String).annotate({
            description: 'string which matched during the scanning',
          }),
        }).annotate({ description: 'Yara rule meta data section' }),
      ),
    ).annotate({ description: 'matched YARA rules' }),
  ),
  yara_command: Schema.String.annotate({ description: 'Yara command executed' }),
})

export type ApplyYaraRule = Schema.Schema.Type<typeof ApplyYaraRuleSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.String,
  status: Schema.Number.check(Schema.isInt()),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const YaraSchema = Schema.Struct({
  meta: Schema.Struct({
    date: Schema.String.annotate({ description: 'Date of the YARA rule created' }),
    md5sum: Schema.String.annotate({ description: 'MD5 check sum' }),
    sha256sum: Schema.String.annotate({ description: 'SHA 256 check sum' }),
    sha512sum: Schema.String.annotate({ description: 'SHA 512 check sum' }),
  }).annotate({ description: 'Yara rule meta data section' }),
  name: Schema.String.annotate({ description: 'Yara rule name' }),
  strings: Schema.Array(Schema.Array(Schema.String).check(Schema.isBetweenLength(2, 2))).annotate({
    description: 'Yara rule string section',
  }),
})

export type Yara = Schema.Schema.Type<typeof YaraSchema>

export const postApplyYaraRulesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'file' }),
      is_unpacking_required: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      rules: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.annotate({ description: 'Rule as BASE-64 encoded string' }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
        ),
      ),
    }),
  ),
})

export const headCleanHandler = defineHandler({})

export const postEmulationOutputHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'file' }) }),
  ),
})

export const postGeneratePartialYaraRulesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({ description: 'file' }),
      is_unpacking_required: Schema.optionalKey(Schema.Literals(['true', 'false'])),
      minimum_string_length: Schema.optionalKey(Schema.String),
      strings_to_ignore: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String).check(Schema.isMinLength(0), Schema.isMaxLength(1000)),
          ),
        ),
      ),
    }),
  ),
})

export const postUnpackHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.instanceOf(File).annotate({ description: 'file' }) }),
  ),
})
