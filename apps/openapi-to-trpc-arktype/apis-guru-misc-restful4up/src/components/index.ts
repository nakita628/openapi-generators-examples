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

export type ApplyYaraRuleSchema = typeof ApplyYaraRuleSchema.infer

export const ErrorSchema = type({ message: 'string', status: 'number.integer' })

export type ErrorSchema = typeof ErrorSchema.infer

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

export type YaraSchema = typeof YaraSchema.infer
