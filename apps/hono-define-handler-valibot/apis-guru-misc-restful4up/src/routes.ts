import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ApplyYaraRuleSchema = v.object({
  error_message: v.optional(v.pipe(v.string(), v.description('error message, if YARA failed'))),
  is_success: v.pipe(v.boolean(), v.description('is operation success')),
  matched_yara_rules: v.optional(
    v.pipe(
      v.array(
        v.array(
          v.pipe(
            v.object({
              rule: v.pipe(v.string(), v.description('matched rule')),
              string_information: v.pipe(
                v.array(v.string()),
                v.description('string which matched during the scanning'),
              ),
            }),
            v.description('Yara rule meta data section'),
          ),
        ),
      ),
      v.description('matched YARA rules'),
    ),
  ),
  yara_command: v.pipe(v.string(), v.description('Yara command executed')),
})

export type ApplyYaraRule = v.InferOutput<typeof ApplyYaraRuleSchema>

export const ErrorSchema = v.object({
  message: v.string(),
  status: v.pipe(v.number(), v.integer()),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const YaraSchema = v.object({
  meta: v.pipe(
    v.object({
      date: v.pipe(v.string(), v.description('Date of the YARA rule created')),
      md5sum: v.pipe(v.string(), v.description('MD5 check sum')),
      sha256sum: v.pipe(v.string(), v.description('SHA 256 check sum')),
      sha512sum: v.pipe(v.string(), v.description('SHA 512 check sum')),
    }),
    v.description('Yara rule meta data section'),
  ),
  name: v.pipe(v.string(), v.description('Yara rule name')),
  strings: v.pipe(
    v.array(v.pipe(v.array(v.string()), v.length(2))),
    v.description('Yara rule string section'),
  ),
})

export type Yara = v.InferOutput<typeof YaraSchema>

export const postApplyYaraRulesHandler = defineHandler({
  form: v.object({
    file: v.pipe(v.file(), v.description('file')),
    is_unpacking_required: v.optional(v.picklist(['true', 'false'])),
    rules: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.pipe(v.string(), v.description('Rule as BASE-64 encoded string'))),
      v.minLength(1),
      v.maxLength(10),
    ),
  }),
})

export const headCleanHandler = defineHandler({})

export const postEmulationOutputHandler = defineHandler({
  form: v.object({ file: v.pipe(v.file(), v.description('file')) }),
})

export const postGeneratePartialYaraRulesHandler = defineHandler({
  form: v.object({
    file: v.pipe(v.file(), v.description('file')),
    is_unpacking_required: v.optional(v.picklist(['true', 'false'])),
    minimum_string_length: v.optional(v.string()),
    strings_to_ignore: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
        v.minLength(0),
        v.maxLength(1000),
      ),
    ),
  }),
})

export const postUnpackHandler = defineHandler({
  form: v.object({ file: v.pipe(v.file(), v.description('file')) }),
})
