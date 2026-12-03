import { t } from 'elysia'

export const ApplyYaraRuleSchema = t.Object({
  error_message: t.Optional(t.String({ description: 'error message, if YARA failed' })),
  is_success: t.Boolean({ description: 'is operation success' }),
  matched_yara_rules: t.Optional(
    t.Array(
      t.Array(
        t.Object(
          {
            rule: t.String({ description: 'matched rule' }),
            string_information: t.Array(t.String(), {
              description: 'string which matched during the scanning',
            }),
          },
          { description: 'Yara rule meta data section' },
        ),
      ),
      { description: 'matched YARA rules' },
    ),
  ),
  yara_command: t.String({ description: 'Yara command executed' }),
})

export const ErrorSchema = t.Object({
  message: t.String(),
  status: t.Integer({ maximum: 9007199254740991 }),
})

export const YaraSchema = t.Object({
  meta: t.Object(
    {
      date: t.String({ description: 'Date of the YARA rule created' }),
      md5sum: t.String({ description: 'MD5 check sum' }),
      sha256sum: t.String({ description: 'SHA 256 check sum' }),
      sha512sum: t.String({ description: 'SHA 512 check sum' }),
    },
    { description: 'Yara rule meta data section' },
  ),
  name: t.String({ description: 'Yara rule name' }),
  strings: t.Array(t.Array(t.String(), { minItems: 2, maxItems: 2 }), {
    description: 'Yara rule string section',
  }),
})
