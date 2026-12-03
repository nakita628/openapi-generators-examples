import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApplyYaraRuleSchema = type({
  'error_message?': type('string').describe('error message, if YARA failed'),
  is_success: type('boolean').describe('is operation success'),
  'matched_yara_rules?': type(
    type(
      type({
        rule: type('string').describe('matched rule'),
        string_information: type('string[]').describe('string which matched during the scanning'),
      }).describe('Yara rule meta data section'),
    ).array(),
  )
    .array()
    .describe('matched YARA rules'),
  yara_command: type('string').describe('Yara command executed'),
})

export type ApplyYaraRule = typeof ApplyYaraRuleSchema.infer

export const ErrorSchema = type({ message: 'string', status: 'number.integer' })

export type Error = typeof ErrorSchema.infer

export const YaraSchema = type({
  meta: type({
    date: type('string').describe('Date of the YARA rule created'),
    md5sum: type('string').describe('MD5 check sum'),
    sha256sum: type('string').describe('SHA 256 check sum'),
    sha512sum: type('string').describe('SHA 512 check sum'),
  }).describe('Yara rule meta data section'),
  name: type('string').describe('Yara rule name'),
  strings: type(type('string[]').and(type('unknown[] == 2')))
    .array()
    .describe('Yara rule string section'),
})

export type Yara = typeof YaraSchema.infer

export const postApplyYaraRulesHandler = defineHandler({
  form: {
    '~standard': type({
      file: type('File').describe('file'),
      'is_unpacking_required?': "'true' | 'false'",
      rules: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(type('string').describe('Rule as BASE-64 encoded string')).array()).and(
          type('1 <= unknown[] <= 10'),
        ),
      ),
    })['~standard'],
  },
})

export const headCleanHandler = defineHandler({})

export const postEmulationOutputHandler = defineHandler({
  form: { '~standard': type({ file: type('File').describe('file') })['~standard'] },
})

export const postGeneratePartialYaraRulesHandler = defineHandler({
  form: {
    '~standard': type({
      file: type('File').describe('file'),
      'is_unpacking_required?': "'true' | 'false'",
      'minimum_string_length?': 'string',
      'strings_to_ignore?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('0 <= unknown[] <= 1000')),
      ),
    })['~standard'],
  },
})

export const postUnpackHandler = defineHandler({
  form: { '~standard': type({ file: type('File').describe('file') })['~standard'] },
})
