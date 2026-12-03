import { Type, type Static } from 'typebox'

export const ApplyYaraRuleSchema = Type.Object(
  {
    error_message: Type.Optional(Type.String({ description: 'error message, if YARA failed' })),
    is_success: Type.Boolean({ description: 'is operation success' }),
    matched_yara_rules: Type.Optional(
      Type.Array(
        Type.Array(
          Type.Object(
            {
              rule: Type.String({ description: 'matched rule' }),
              string_information: Type.Array(Type.String(), {
                description: 'string which matched during the scanning',
              }),
            },
            { description: 'Yara rule meta data section' },
          ),
        ),
        { description: 'matched YARA rules' },
      ),
    ),
    yara_command: Type.String({ description: 'Yara command executed' }),
  },
  { ref: 'apply_yara_rule' },
)

export type ApplyYaraRule = Static<typeof ApplyYaraRuleSchema>

export const ErrorSchema = Type.Object(
  { message: Type.String(), status: Type.Integer() },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const YaraSchema = Type.Object(
  {
    meta: Type.Object(
      {
        date: Type.String({ description: 'Date of the YARA rule created' }),
        md5sum: Type.String({ description: 'MD5 check sum' }),
        sha256sum: Type.String({ description: 'SHA 256 check sum' }),
        sha512sum: Type.String({ description: 'SHA 512 check sum' }),
      },
      { description: 'Yara rule meta data section' },
    ),
    name: Type.String({ description: 'Yara rule name' }),
    strings: Type.Array(Type.Array(Type.String(), { minItems: 2, maxItems: 2 }), {
      description: 'Yara rule string section',
    }),
  },
  { ref: 'yara' },
)

export type Yara = Static<typeof YaraSchema>
