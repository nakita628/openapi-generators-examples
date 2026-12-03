import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const DeleteLexiconOutputSchema = Schema.Struct({})
  .annotate({ jsonSchemaExamples: [{}] })
  .annotate({ identifier: 'DeleteLexiconOutput' })

export type DeleteLexiconOutput = Schema.Schema.Type<typeof DeleteLexiconOutputSchema>

export const LexiconNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'LexiconNotFoundException',
})

export type LexiconNotFoundException = Schema.Schema.Type<typeof LexiconNotFoundExceptionSchema>

export const ServiceFailureExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ServiceFailureException',
})

export type ServiceFailureException = Schema.Schema.Type<typeof ServiceFailureExceptionSchema>

export const GenderSchema = Schema.Literals(['Female', 'Male']).annotate({ identifier: 'Gender' })

export type Gender = Schema.Schema.Type<typeof GenderSchema>

export const VoiceIdSchema = Schema.Literals([
  'Aditi',
  'Amy',
  'Astrid',
  'Bianca',
  'Brian',
  'Camila',
  'Carla',
  'Carmen',
  'Celine',
  'Chantal',
  'Conchita',
  'Cristiano',
  'Dora',
  'Emma',
  'Enrique',
  'Ewa',
  'Filiz',
  'Gabrielle',
  'Geraint',
  'Giorgio',
  'Gwyneth',
  'Hans',
  'Ines',
  'Ivy',
  'Jacek',
  'Jan',
  'Joanna',
  'Joey',
  'Justin',
  'Karl',
  'Kendra',
  'Kevin',
  'Kimberly',
  'Lea',
  'Liv',
  'Lotte',
  'Lucia',
  'Lupe',
  'Mads',
  'Maja',
  'Marlene',
  'Mathieu',
  'Matthew',
  'Maxim',
  'Mia',
  'Miguel',
  'Mizuki',
  'Naja',
  'Nicole',
  'Olivia',
  'Penelope',
  'Raveena',
  'Ricardo',
  'Ruben',
  'Russell',
  'Salli',
  'Seoyeon',
  'Takumi',
  'Tatyana',
  'Vicki',
  'Vitoria',
  'Zeina',
  'Zhiyu',
  'Aria',
  'Ayanda',
  'Arlet',
  'Hannah',
  'Arthur',
  'Daniel',
  'Liam',
  'Pedro',
  'Kajal',
  'Hiujin',
  'Laura',
  'Elin',
  'Ida',
  'Suvi',
  'Ola',
  'Hala',
  'Andres',
  'Sergio',
  'Remi',
  'Adriano',
  'Thiago',
  'Ruth',
  'Stephen',
  'Kazuha',
  'Tomoko',
  'Niamh',
  'Sofie',
  'Lisa',
  'Isabelle',
]).annotate({ identifier: 'VoiceId' })

export type VoiceId = Schema.Schema.Type<typeof VoiceIdSchema>

export const LanguageCodeSchema = Schema.Literals([
  'arb',
  'cmn-CN',
  'cy-GB',
  'da-DK',
  'de-DE',
  'en-AU',
  'en-GB',
  'en-GB-WLS',
  'en-IN',
  'en-US',
  'es-ES',
  'es-MX',
  'es-US',
  'fr-CA',
  'fr-FR',
  'is-IS',
  'it-IT',
  'ja-JP',
  'hi-IN',
  'ko-KR',
  'nb-NO',
  'nl-NL',
  'pl-PL',
  'pt-BR',
  'pt-PT',
  'ro-RO',
  'ru-RU',
  'sv-SE',
  'tr-TR',
  'en-NZ',
  'en-ZA',
  'ca-ES',
  'de-AT',
  'yue-CN',
  'ar-AE',
  'fi-FI',
  'en-IE',
  'nl-BE',
  'fr-BE',
]).annotate({ identifier: 'LanguageCode' })

export type LanguageCode = Schema.Schema.Type<typeof LanguageCodeSchema>

export const LanguageNameSchema = Schema.String.annotate({ identifier: 'LanguageName' })

export type LanguageName = Schema.Schema.Type<typeof LanguageNameSchema>

export const VoiceNameSchema = Schema.String.annotate({ identifier: 'VoiceName' })

export type VoiceName = Schema.Schema.Type<typeof VoiceNameSchema>

export const LanguageCodeListSchema = Schema.Array(LanguageCodeSchema).annotate({
  identifier: 'LanguageCodeList',
})

export type LanguageCodeList = Schema.Schema.Type<typeof LanguageCodeListSchema>

export const EngineSchema = Schema.Literals(['standard', 'neural']).annotate({
  identifier: 'Engine',
})

export type Engine = Schema.Schema.Type<typeof EngineSchema>

export const EngineListSchema = Schema.Array(EngineSchema).annotate({ identifier: 'EngineList' })

export type EngineList = Schema.Schema.Type<typeof EngineListSchema>

export const VoiceSchema = Schema.Struct({
  Gender: Schema.optionalKey(
    (() => {
      const M0 = GenderSchema
      const M1 = Schema.Unknown.annotate({ description: 'Gender of the voice.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Id: Schema.optionalKey(
    (() => {
      const M0 = VoiceIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Amazon Polly assigned voice ID. This is the ID that you specify when calling the <code>SynthesizeSpeech</code> operation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = LanguageCodeSchema
      const M1 = Schema.Unknown.annotate({ description: 'Language code of the voice.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LanguageName: Schema.optionalKey(
    (() => {
      const M0 = LanguageNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Human readable name of the language in English.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Name: Schema.optionalKey(
    (() => {
      const M0 = VoiceNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Name of the voice (for example, Salli, Kendra, etc.). This provides a human readable voice name that you might display in your application.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  AdditionalLanguageCodes: Schema.optionalKey(
    (() => {
      const M0 = LanguageCodeListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Additional codes for languages available for the specified voice in addition to its default language. </p> <p>For example, the default language for Aditi is Indian English (en-IN) because it was first used for that language. Since Aditi is bilingual and fluent in both Indian English and Hindi, this parameter would show the code <code>hi-IN</code>.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SupportedEngines: Schema.optionalKey(
    (() => {
      const M0 = EngineListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Specifies which engines (<code>standard</code> or <code>neural</code>) that are supported by a given voice.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Description of the voice.' })
  .annotate({ identifier: 'Voice' })

export type Voice = Schema.Schema.Type<typeof VoiceSchema>

export const VoiceListSchema = Schema.Array(VoiceSchema).annotate({ identifier: 'VoiceList' })

export type VoiceList = Schema.Schema.Type<typeof VoiceListSchema>

export const NextTokenSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 4096, {
    expected: 'a string of at most 4096 characters',
  }),
).annotate({ identifier: 'NextToken' })

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const DescribeVoicesOutputSchema = Schema.Struct({
  Voices: Schema.optionalKey(
    (() => {
      const M0 = VoiceListSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of voices with their properties.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The pagination token to use in the next request to continue the listing of voices. <code>NextToken</code> is returned only if the response is truncated.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Voices: [
          {
            Gender: 'Female',
            Id: 'Emma',
            LanguageCode: 'en-GB',
            LanguageName: 'British English',
            Name: 'Emma',
          },
          {
            Gender: 'Male',
            Id: 'Brian',
            LanguageCode: 'en-GB',
            LanguageName: 'British English',
            Name: 'Brian',
          },
          {
            Gender: 'Female',
            Id: 'Amy',
            LanguageCode: 'en-GB',
            LanguageName: 'British English',
            Name: 'Amy',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'DescribeVoicesOutput' })

export type DescribeVoicesOutput = Schema.Schema.Type<typeof DescribeVoicesOutputSchema>

export const InvalidNextTokenExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidNextTokenException',
})

export type InvalidNextTokenException = Schema.Schema.Type<typeof InvalidNextTokenExceptionSchema>

export const LexiconContentSchema = Schema.String.annotate({ identifier: 'LexiconContent' })

export type LexiconContent = Schema.Schema.Type<typeof LexiconContentSchema>

export const LexiconNameSchema = Schema.String.check(
  Schema.isPattern(/[0-9A-Za-z]{1,20}/),
).annotate({ identifier: 'LexiconName' })

export type LexiconName = Schema.Schema.Type<typeof LexiconNameSchema>

export const LexiconSchema = Schema.Struct({
  Content: Schema.optionalKey(
    (() => {
      const M0 = LexiconContentSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Lexicon content in string format. The content of a lexicon must be in PLS format.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Name: Schema.optionalKey(
    (() => {
      const M0 = LexiconNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Name of the lexicon.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Provides lexicon name and lexicon content in string format. For more information, see <a href="https://www.w3.org/TR/pronunciation-lexicon/">Pronunciation Lexicon Specification (PLS) Version 1.0</a>.',
  })
  .annotate({ identifier: 'Lexicon' })

export type Lexicon = Schema.Schema.Type<typeof LexiconSchema>

export const AlphabetSchema = Schema.String.annotate({ identifier: 'Alphabet' })

export type Alphabet = Schema.Schema.Type<typeof AlphabetSchema>

export const LastModifiedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'LastModified' })

export type LastModified = Schema.Schema.Type<typeof LastModifiedSchema>

export const LexiconArnSchema = Schema.String.annotate({ identifier: 'LexiconArn' })

export type LexiconArn = Schema.Schema.Type<typeof LexiconArnSchema>

export const LexemesCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'LexemesCount',
})

export type LexemesCount = Schema.Schema.Type<typeof LexemesCountSchema>

export const SizeSchema = Schema.Number.check(Schema.isInt()).annotate({ identifier: 'Size' })

export type Size = Schema.Schema.Type<typeof SizeSchema>

export const LexiconAttributesSchema = Schema.Struct({
  Alphabet: Schema.optionalKey(
    (() => {
      const M0 = AlphabetSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Phonetic alphabet used in the lexicon. Valid values are <code>ipa</code> and <code>x-sampa</code>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = LanguageCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Language code that the lexicon applies to. A lexicon with a language code such as "en" would be applied to all English languages (en-GB, en-US, en-AUS, en-WLS, and so on.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LastModified: Schema.optionalKey(
    (() => {
      const M0 = LastModifiedSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Date lexicon was last modified (a timestamp value).',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LexiconArn: Schema.optionalKey(
    (() => {
      const M0 = LexiconArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Amazon Resource Name (ARN) of the lexicon.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LexemesCount: Schema.optionalKey(
    (() => {
      const M0 = LexemesCountSchema
      const M1 = Schema.Unknown.annotate({ description: 'Number of lexemes in the lexicon.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Size: Schema.optionalKey(
    (() => {
      const M0 = SizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Total size of the lexicon, in characters.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      'Contains metadata describing the lexicon such as the number of lexemes, language code, and so on. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
  })
  .annotate({ identifier: 'LexiconAttributes' })

export type LexiconAttributes = Schema.Schema.Type<typeof LexiconAttributesSchema>

export const GetLexiconOutputSchema = Schema.Struct({
  Lexicon: Schema.optionalKey(
    (() => {
      const M0 = LexiconSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Lexicon object that provides name and the string content of the lexicon. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LexiconAttributes: Schema.optionalKey(
    (() => {
      const M0 = LexiconAttributesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Metadata of the lexicon, including phonetic alphabetic used, language code, lexicon ARN, number of lexemes defined in the lexicon, and size of lexicon in bytes.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Lexicon: {
          Content:
            '<?xml version="1.0" encoding="UTF-8"?>\r\n<lexicon version="1.0" \r\n      xmlns="http://www.w3.org/2005/01/pronunciation-lexicon"\r\n      xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" \r\n      xsi:schemaLocation="http://www.w3.org/2005/01/pronunciation-lexicon \r\n        http://www.w3.org/TR/2007/CR-pronunciation-lexicon-20071212/pls.xsd"\r\n      alphabet="ipa" \r\n      xml:lang="en-US">\r\n  <lexeme>\r\n    <grapheme>W3C</grapheme>\r\n    <alias>World Wide Web Consortium</alias>\r\n  </lexeme>\r\n</lexicon>',
          Name: 'example',
        },
        LexiconAttributes: {
          Alphabet: 'ipa',
          LanguageCode: 'en-US',
          LastModified: 1478542980.117,
          LexemesCount: 1,
          LexiconArn: 'arn:aws:polly:us-east-1:123456789012:lexicon/example',
          Size: 503,
        },
      },
    ],
  })
  .annotate({ identifier: 'GetLexiconOutput' })

export type GetLexiconOutput = Schema.Schema.Type<typeof GetLexiconOutputSchema>

export const TaskIdSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9_-]{1,100}$/),
).annotate({ identifier: 'TaskId' })

export type TaskId = Schema.Schema.Type<typeof TaskIdSchema>

export const TaskStatusSchema = Schema.Literals([
  'scheduled',
  'inProgress',
  'completed',
  'failed',
]).annotate({ identifier: 'TaskStatus' })

export type TaskStatus = Schema.Schema.Type<typeof TaskStatusSchema>

export const TaskStatusReasonSchema = Schema.String.annotate({ identifier: 'TaskStatusReason' })

export type TaskStatusReason = Schema.Schema.Type<typeof TaskStatusReasonSchema>

export const OutputUriSchema = Schema.String.annotate({ identifier: 'OutputUri' })

export type OutputUri = Schema.Schema.Type<typeof OutputUriSchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'DateTime' })

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const RequestCharactersSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'RequestCharacters',
})

export type RequestCharacters = Schema.Schema.Type<typeof RequestCharactersSchema>

export const SnsTopicArnSchema = Schema.String.check(
  Schema.isPattern(
    /^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/,
  ),
).annotate({ identifier: 'SnsTopicArn' })

export type SnsTopicArn = Schema.Schema.Type<typeof SnsTopicArnSchema>

export const LexiconNameListSchema = Schema.Array(LexiconNameSchema)
  .check(Schema.isMaxLength(5))
  .annotate({ identifier: 'LexiconNameList' })

export type LexiconNameList = Schema.Schema.Type<typeof LexiconNameListSchema>

export const OutputFormatSchema = Schema.Literals(['json', 'mp3', 'ogg_vorbis', 'pcm']).annotate({
  identifier: 'OutputFormat',
})

export type OutputFormat = Schema.Schema.Type<typeof OutputFormatSchema>

export const SampleRateSchema = Schema.String.annotate({ identifier: 'SampleRate' })

export type SampleRate = Schema.Schema.Type<typeof SampleRateSchema>

export const SpeechMarkTypeSchema = Schema.Literals([
  'sentence',
  'ssml',
  'viseme',
  'word',
]).annotate({ identifier: 'SpeechMarkType' })

export type SpeechMarkType = Schema.Schema.Type<typeof SpeechMarkTypeSchema>

export const SpeechMarkTypeListSchema = Schema.Array(SpeechMarkTypeSchema)
  .check(Schema.isMaxLength(4))
  .annotate({ identifier: 'SpeechMarkTypeList' })

export type SpeechMarkTypeList = Schema.Schema.Type<typeof SpeechMarkTypeListSchema>

export const TextTypeSchema = Schema.Literals(['ssml', 'text']).annotate({ identifier: 'TextType' })

export type TextType = Schema.Schema.Type<typeof TextTypeSchema>

export const SynthesisTaskSchema = Schema.Struct({
  Engine: Schema.optionalKey(
    (() => {
      const M0 = EngineSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  TaskId: Schema.optionalKey(
    (() => {
      const M0 = TaskIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Polly generated identifier for a speech synthesis task.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  TaskStatus: Schema.optionalKey(
    (() => {
      const M0 = TaskStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Current status of the individual speech synthesis task.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  TaskStatusReason: Schema.optionalKey(
    (() => {
      const M0 = TaskStatusReasonSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Reason for the current status of a specific speech synthesis task, including errors if the task has failed.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  OutputUri: Schema.optionalKey(
    (() => {
      const M0 = OutputUriSchema
      const M1 = Schema.Unknown.annotate({ description: 'Pathway for the output speech file.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  CreationTime: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Timestamp for the time the synthesis task was started.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  RequestCharacters: Schema.optionalKey(
    (() => {
      const M0 = RequestCharactersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Number of billable characters synthesized.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SnsTopicArn: Schema.optionalKey(
    (() => {
      const M0 = SnsTopicArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LexiconNames: Schema.optionalKey(
    (() => {
      const M0 = LexiconNameListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  OutputFormat: Schema.optionalKey(
    (() => {
      const M0 = OutputFormatSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SampleRate: Schema.optionalKey(
    (() => {
      const M0 = SampleRateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SpeechMarkTypes: Schema.optionalKey(
    (() => {
      const M0 = SpeechMarkTypeListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of speech marks returned for the input text.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  TextType: Schema.optionalKey(
    (() => {
      const M0 = TextTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  VoiceId: Schema.optionalKey(
    (() => {
      const M0 = VoiceIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'Voice ID to use for the synthesis. ' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = LanguageCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Optional language code for a synthesis task. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description: 'SynthesisTask object that provides information about a speech synthesis task.',
  })
  .annotate({ identifier: 'SynthesisTask' })

export type SynthesisTask = Schema.Schema.Type<typeof SynthesisTaskSchema>

export const GetSpeechSynthesisTaskOutputSchema = Schema.Struct({
  SynthesisTask: Schema.optionalKey(
    (() => {
      const M0 = SynthesisTaskSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'SynthesisTask object that provides information from the requested task, including output format, creation time, task status, and so on.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetSpeechSynthesisTaskOutput' })

export type GetSpeechSynthesisTaskOutput = Schema.Schema.Type<
  typeof GetSpeechSynthesisTaskOutputSchema
>

export const InvalidTaskIdExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidTaskIdException',
})

export type InvalidTaskIdException = Schema.Schema.Type<typeof InvalidTaskIdExceptionSchema>

export const SynthesisTaskNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'SynthesisTaskNotFoundException',
})

export type SynthesisTaskNotFoundException = Schema.Schema.Type<
  typeof SynthesisTaskNotFoundExceptionSchema
>

export const LexiconDescriptionSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = LexiconNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Name of the lexicon.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = LexiconAttributesSchema
      const M1 = Schema.Unknown.annotate({ description: 'Provides lexicon metadata.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Describes the content of the lexicon.' })
  .annotate({ identifier: 'LexiconDescription' })

export type LexiconDescription = Schema.Schema.Type<typeof LexiconDescriptionSchema>

export const LexiconDescriptionListSchema = Schema.Array(LexiconDescriptionSchema).annotate({
  identifier: 'LexiconDescriptionList',
})

export type LexiconDescriptionList = Schema.Schema.Type<typeof LexiconDescriptionListSchema>

export const ListLexiconsOutputSchema = Schema.Struct({
  Lexicons: Schema.optionalKey(
    (() => {
      const M0 = LexiconDescriptionListSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of lexicon names and attributes.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The pagination token to use in the next request to continue the listing of lexicons. <code>NextToken</code> is returned only if the response is truncated.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    jsonSchemaExamples: [
      {
        Lexicons: [
          {
            Attributes: {
              Alphabet: 'ipa',
              LanguageCode: 'en-US',
              LastModified: 1478542980.117,
              LexemesCount: 1,
              LexiconArn: 'arn:aws:polly:us-east-1:123456789012:lexicon/example',
              Size: 503,
            },
            Name: 'example',
          },
        ],
      },
    ],
  })
  .annotate({ identifier: 'ListLexiconsOutput' })

export type ListLexiconsOutput = Schema.Schema.Type<typeof ListLexiconsOutputSchema>

export const SynthesisTasksSchema = Schema.Array(SynthesisTaskSchema).annotate({
  identifier: 'SynthesisTasks',
})

export type SynthesisTasks = Schema.Schema.Type<typeof SynthesisTasksSchema>

export const ListSpeechSynthesisTasksOutputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = NextTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'An opaque pagination token returned from the previous List operation in this request. If present, this indicates where to continue the listing.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SynthesisTasks: Schema.optionalKey(
    (() => {
      const M0 = SynthesisTasksSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of SynthesisTask objects that provides information from the specified task in the list request, including output format, creation time, task status, and so on.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListSpeechSynthesisTasksOutput' })

export type ListSpeechSynthesisTasksOutput = Schema.Schema.Type<
  typeof ListSpeechSynthesisTasksOutputSchema
>

export const PutLexiconOutputSchema = Schema.Struct({})
  .annotate({ jsonSchemaExamples: [{}] })
  .annotate({ identifier: 'PutLexiconOutput' })

export type PutLexiconOutput = Schema.Schema.Type<typeof PutLexiconOutputSchema>

export const InvalidLexiconExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidLexiconException',
})

export type InvalidLexiconException = Schema.Schema.Type<typeof InvalidLexiconExceptionSchema>

export const UnsupportedPlsAlphabetExceptionSchema = Schema.Unknown.annotate({
  identifier: 'UnsupportedPlsAlphabetException',
})

export type UnsupportedPlsAlphabetException = Schema.Schema.Type<
  typeof UnsupportedPlsAlphabetExceptionSchema
>

export const UnsupportedPlsLanguageExceptionSchema = Schema.Unknown.annotate({
  identifier: 'UnsupportedPlsLanguageException',
})

export type UnsupportedPlsLanguageException = Schema.Schema.Type<
  typeof UnsupportedPlsLanguageExceptionSchema
>

export const LexiconSizeExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'LexiconSizeExceededException',
})

export type LexiconSizeExceededException = Schema.Schema.Type<
  typeof LexiconSizeExceededExceptionSchema
>

export const MaxLexemeLengthExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'MaxLexemeLengthExceededException',
})

export type MaxLexemeLengthExceededException = Schema.Schema.Type<
  typeof MaxLexemeLengthExceededExceptionSchema
>

export const MaxLexiconsNumberExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'MaxLexiconsNumberExceededException',
})

export type MaxLexiconsNumberExceededException = Schema.Schema.Type<
  typeof MaxLexiconsNumberExceededExceptionSchema
>

export const StartSpeechSynthesisTaskOutputSchema = Schema.Struct({
  SynthesisTask: Schema.optionalKey(
    (() => {
      const M0 = SynthesisTaskSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'SynthesisTask object that provides information and attributes about a newly submitted speech synthesis task.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'StartSpeechSynthesisTaskOutput' })

export type StartSpeechSynthesisTaskOutput = Schema.Schema.Type<
  typeof StartSpeechSynthesisTaskOutputSchema
>

export const TextLengthExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'TextLengthExceededException',
})

export type TextLengthExceededException = Schema.Schema.Type<
  typeof TextLengthExceededExceptionSchema
>

export const InvalidS3BucketExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidS3BucketException',
})

export type InvalidS3BucketException = Schema.Schema.Type<typeof InvalidS3BucketExceptionSchema>

export const InvalidS3KeyExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidS3KeyException',
})

export type InvalidS3KeyException = Schema.Schema.Type<typeof InvalidS3KeyExceptionSchema>

export const InvalidSampleRateExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidSampleRateException',
})

export type InvalidSampleRateException = Schema.Schema.Type<typeof InvalidSampleRateExceptionSchema>

export const InvalidSnsTopicArnExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidSnsTopicArnException',
})

export type InvalidSnsTopicArnException = Schema.Schema.Type<
  typeof InvalidSnsTopicArnExceptionSchema
>

export const InvalidSsmlExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InvalidSsmlException',
})

export type InvalidSsmlException = Schema.Schema.Type<typeof InvalidSsmlExceptionSchema>

export const EngineNotSupportedExceptionSchema = Schema.Unknown.annotate({
  identifier: 'EngineNotSupportedException',
})

export type EngineNotSupportedException = Schema.Schema.Type<
  typeof EngineNotSupportedExceptionSchema
>

export const MarksNotSupportedForFormatExceptionSchema = Schema.Unknown.annotate({
  identifier: 'MarksNotSupportedForFormatException',
})

export type MarksNotSupportedForFormatException = Schema.Schema.Type<
  typeof MarksNotSupportedForFormatExceptionSchema
>

export const SsmlMarksNotSupportedForTextTypeExceptionSchema = Schema.Unknown.annotate({
  identifier: 'SsmlMarksNotSupportedForTextTypeException',
})

export type SsmlMarksNotSupportedForTextTypeException = Schema.Schema.Type<
  typeof SsmlMarksNotSupportedForTextTypeExceptionSchema
>

export const LanguageNotSupportedExceptionSchema = Schema.Unknown.annotate({
  identifier: 'LanguageNotSupportedException',
})

export type LanguageNotSupportedException = Schema.Schema.Type<
  typeof LanguageNotSupportedExceptionSchema
>

export const AudioStreamSchema = Schema.String.annotate({ identifier: 'AudioStream' })

export type AudioStream = Schema.Schema.Type<typeof AudioStreamSchema>

export const SynthesizeSpeechOutputSchema = Schema.Struct({
  AudioStream: Schema.optionalKey(
    (() => {
      const M0 = AudioStreamSchema
      const M1 = Schema.Unknown.annotate({
        description: ' Stream containing the synthesized speech. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    jsonSchemaExamples: [{ AudioStream: 'TEXT', ContentType: 'audio/mpeg', RequestCharacters: 37 }],
  })
  .annotate({ identifier: 'SynthesizeSpeechOutput' })

export type SynthesizeSpeechOutput = Schema.Schema.Type<typeof SynthesizeSpeechOutputSchema>

export const ContentTypeSchema = Schema.String.annotate({ identifier: 'ContentType' })

export type ContentType = Schema.Schema.Type<typeof ContentTypeSchema>

export const DeleteLexiconInputSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteLexiconInput',
})

export type DeleteLexiconInput = Schema.Schema.Type<typeof DeleteLexiconInputSchema>

export const IncludeAdditionalLanguageCodesSchema = Schema.Boolean.annotate({
  identifier: 'IncludeAdditionalLanguageCodes',
})

export type IncludeAdditionalLanguageCodes = Schema.Schema.Type<
  typeof IncludeAdditionalLanguageCodesSchema
>

export const DescribeVoicesInputSchema = Schema.Struct({}).annotate({
  identifier: 'DescribeVoicesInput',
})

export type DescribeVoicesInput = Schema.Schema.Type<typeof DescribeVoicesInputSchema>

export const GetLexiconInputSchema = Schema.Struct({}).annotate({ identifier: 'GetLexiconInput' })

export type GetLexiconInput = Schema.Schema.Type<typeof GetLexiconInputSchema>

export const GetSpeechSynthesisTaskInputSchema = Schema.Struct({}).annotate({
  identifier: 'GetSpeechSynthesisTaskInput',
})

export type GetSpeechSynthesisTaskInput = Schema.Schema.Type<
  typeof GetSpeechSynthesisTaskInputSchema
>

export const ListLexiconsInputSchema = Schema.Struct({}).annotate({
  identifier: 'ListLexiconsInput',
})

export type ListLexiconsInput = Schema.Schema.Type<typeof ListLexiconsInputSchema>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'MaxResults' })

export type MaxResults = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListSpeechSynthesisTasksInputSchema = Schema.Struct({}).annotate({
  identifier: 'ListSpeechSynthesisTasksInput',
})

export type ListSpeechSynthesisTasksInput = Schema.Schema.Type<
  typeof ListSpeechSynthesisTasksInputSchema
>

export const OutputS3BucketNameSchema = Schema.String.check(
  Schema.isPattern(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/),
).annotate({ identifier: 'OutputS3BucketName' })

export type OutputS3BucketName = Schema.Schema.Type<typeof OutputS3BucketNameSchema>

export const OutputS3KeyPrefixSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/),
).annotate({ identifier: 'OutputS3KeyPrefix' })

export type OutputS3KeyPrefix = Schema.Schema.Type<typeof OutputS3KeyPrefixSchema>

export const PutLexiconInputSchema = Schema.Struct({
  Content: (() => {
    const M0 = LexiconContentSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Content of the PLS lexicon as string data.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'PutLexiconInput' })

export type PutLexiconInput = Schema.Schema.Type<typeof PutLexiconInputSchema>

export const TextSchema = Schema.String.annotate({ identifier: 'Text' })

export type Text = Schema.Schema.Type<typeof TextSchema>

export const StartSpeechSynthesisTaskInputSchema = Schema.Struct({
  Engine: Schema.optionalKey(
    (() => {
      const M0 = EngineSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = LanguageCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LexiconNames: Schema.optionalKey(
    (() => {
      const M0 = LexiconNameListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  OutputFormat: (() => {
    const M0 = OutputFormatSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  OutputS3BucketName: (() => {
    const M0 = OutputS3BucketNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Amazon S3 bucket name to which the output file will be saved.',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  OutputS3KeyPrefix: Schema.optionalKey(
    (() => {
      const M0 = OutputS3KeyPrefixSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon S3 key prefix for the output speech file.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SampleRate: Schema.optionalKey(
    (() => {
      const M0 = SampleRateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SnsTopicArn: Schema.optionalKey(
    (() => {
      const M0 = SnsTopicArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SpeechMarkTypes: Schema.optionalKey(
    (() => {
      const M0 = SpeechMarkTypeListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of speech marks returned for the input text.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Text: (() => {
    const M0 = TextSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  TextType: Schema.optionalKey(
    (() => {
      const M0 = TextTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  VoiceId: (() => {
    const M0 = VoiceIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'Voice ID to use for the synthesis. ' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'StartSpeechSynthesisTaskInput' })

export type StartSpeechSynthesisTaskInput = Schema.Schema.Type<
  typeof StartSpeechSynthesisTaskInputSchema
>

export const SynthesizeSpeechInputSchema = Schema.Struct({
  Engine: Schema.optionalKey(
    (() => {
      const M0 = EngineSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LanguageCode: Schema.optionalKey(
    (() => {
      const M0 = LanguageCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LexiconNames: Schema.optionalKey(
    (() => {
      const M0 = LexiconNameListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  OutputFormat: (() => {
    const M0 = OutputFormatSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  SampleRate: Schema.optionalKey(
    (() => {
      const M0 = SampleRateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SpeechMarkTypes: Schema.optionalKey(
    (() => {
      const M0 = SpeechMarkTypeListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of speech marks returned for the input text.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Text: (() => {
    const M0 = TextSchema
    const M1 = Schema.Unknown.annotate({
      description:
        ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  TextType: Schema.optionalKey(
    (() => {
      const M0 = TextTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  VoiceId: (() => {
    const M0 = VoiceIdSchema
    const M1 = Schema.Unknown.annotate({
      description:
        ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'SynthesizeSpeechInput' })

export type SynthesizeSpeechInput = Schema.Schema.Type<typeof SynthesizeSpeechInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
