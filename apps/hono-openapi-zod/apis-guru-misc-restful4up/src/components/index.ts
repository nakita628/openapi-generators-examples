import * as z from 'zod'

export const ApplyYaraRuleSchema = z
  .object({
    error_message: z
      .string()
      .meta({ description: 'error message, if YARA failed' })
      .exactOptional(),
    is_success: z.boolean().meta({ description: 'is operation success' }),
    matched_yara_rules: z
      .array(
        z.array(
          z
            .object({
              rule: z.string().meta({ description: 'matched rule' }),
              string_information: z
                .array(z.string())
                .meta({ description: 'string which matched during the scanning' }),
            })
            .meta({ description: 'Yara rule meta data section' }),
        ),
      )
      .meta({ description: 'matched YARA rules' })
      .exactOptional(),
    yara_command: z.string().meta({ description: 'Yara command executed' }),
  })
  .meta({ ref: 'apply_yara_rule' })

export type ApplyYaraRule = z.infer<typeof ApplyYaraRuleSchema>

export const ErrorSchema = z.object({ message: z.string(), status: z.int() }).meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const YaraSchema = z
  .object({
    meta: z
      .object({
        date: z.string().meta({ description: 'Date of the YARA rule created' }),
        md5sum: z.string().meta({ description: 'MD5 check sum' }),
        sha256sum: z.string().meta({ description: 'SHA 256 check sum' }),
        sha512sum: z.string().meta({ description: 'SHA 512 check sum' }),
      })
      .meta({ description: 'Yara rule meta data section' }),
    name: z.string().meta({ description: 'Yara rule name' }),
    strings: z
      .array(z.array(z.string()).length(2))
      .meta({ description: 'Yara rule string section' }),
  })
  .meta({ ref: 'yara' })

export type Yara = z.infer<typeof YaraSchema>
