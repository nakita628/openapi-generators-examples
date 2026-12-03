import { t } from 'elysia'

export const DeleteLexiconOutputSchema = t.Object({}, { example: {} })

export const LexiconNotFoundExceptionSchema = t.Unknown()

export const ServiceFailureExceptionSchema = t.Unknown()

export const GenderSchema = t.UnionEnum(['Female', 'Male'], { default: undefined })

export const VoiceIdSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LanguageCodeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LanguageNameSchema = t.String()

export const VoiceNameSchema = t.String()

export const LanguageCodeListSchema = t.Array(LanguageCodeSchema)

export const EngineSchema = t.UnionEnum(['standard', 'neural'], { default: undefined })

export const EngineListSchema = t.Array(EngineSchema)

export const VoiceSchema = t.Object(
  {
    Gender: t.Optional(t.Intersect([GenderSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([VoiceIdSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LanguageName: t.Optional(t.Intersect([LanguageNameSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([VoiceNameSchema, t.Unknown()])),
    AdditionalLanguageCodes: t.Optional(t.Intersect([LanguageCodeListSchema, t.Unknown()])),
    SupportedEngines: t.Optional(t.Intersect([EngineListSchema, t.Unknown()])),
  },
  { description: 'Description of the voice.' },
)

export const VoiceListSchema = t.Array(VoiceSchema)

export const NextTokenSchema = t.String({ minLength: 0, maxLength: 4096 })

export const DescribeVoicesOutputSchema = t.Object(
  {
    Voices: t.Optional(t.Intersect([VoiceListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const LexiconContentSchema = t.String()

export const LexiconNameSchema = t.String({ pattern: '[0-9A-Za-z]{1,20}' })

export const LexiconSchema = t.Object(
  {
    Content: t.Optional(t.Intersect([LexiconContentSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([LexiconNameSchema, t.Unknown()])),
  },
  {
    description:
      'Provides lexicon name and lexicon content in string format. For more information, see <a href="https://www.w3.org/TR/pronunciation-lexicon/">Pronunciation Lexicon Specification (PLS) Version 1.0</a>.',
  },
)

export const AlphabetSchema = t.String()

export const LastModifiedSchema = t.Date()

export const LexiconArnSchema = t.String()

export const LexemesCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SizeSchema = t.Integer({ maximum: 9007199254740991 })

export const LexiconAttributesSchema = t.Object(
  {
    Alphabet: t.Optional(t.Intersect([AlphabetSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([LastModifiedSchema, t.Unknown()])),
    LexiconArn: t.Optional(t.Intersect([LexiconArnSchema, t.Unknown()])),
    LexemesCount: t.Optional(t.Intersect([LexemesCountSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([SizeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains metadata describing the lexicon such as the number of lexemes, language code, and so on. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
  },
)

export const GetLexiconOutputSchema = t.Object(
  {
    Lexicon: t.Optional(t.Intersect([LexiconSchema, t.Unknown()])),
    LexiconAttributes: t.Optional(t.Intersect([LexiconAttributesSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const TaskIdSchema = t.String({ pattern: '^[a-zA-Z0-9_-]{1,100}$' })

export const TaskStatusSchema = t.UnionEnum(['scheduled', 'inProgress', 'completed', 'failed'], {
  default: undefined,
})

export const TaskStatusReasonSchema = t.String()

export const OutputUriSchema = t.String()

export const DateTimeSchema = t.Date()

export const RequestCharactersSchema = t.Integer({ maximum: 9007199254740991 })

export const SnsTopicArnSchema = t.String({
  pattern: '^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\\d{12}:[a-zA-Z0-9_-]{1,256}$',
})

export const LexiconNameListSchema = t.Array(LexiconNameSchema, { maxItems: 5 })

export const OutputFormatSchema = t.UnionEnum(['json', 'mp3', 'ogg_vorbis', 'pcm'], {
  default: undefined,
})

export const SampleRateSchema = t.String()

export const SpeechMarkTypeSchema = t.UnionEnum(['sentence', 'ssml', 'viseme', 'word'], {
  default: undefined,
})

export const SpeechMarkTypeListSchema = t.Array(SpeechMarkTypeSchema, { maxItems: 4 })

export const TextTypeSchema = t.UnionEnum(['ssml', 'text'], { default: undefined })

export const SynthesisTaskSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([EngineSchema, t.Unknown()])),
    TaskId: t.Optional(t.Intersect([TaskIdSchema, t.Unknown()])),
    TaskStatus: t.Optional(t.Intersect([TaskStatusSchema, t.Unknown()])),
    TaskStatusReason: t.Optional(t.Intersect([TaskStatusReasonSchema, t.Unknown()])),
    OutputUri: t.Optional(t.Intersect([OutputUriSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    RequestCharacters: t.Optional(t.Intersect([RequestCharactersSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([SnsTopicArnSchema, t.Unknown()])),
    LexiconNames: t.Optional(t.Intersect([LexiconNameListSchema, t.Unknown()])),
    OutputFormat: t.Optional(t.Intersect([OutputFormatSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([SampleRateSchema, t.Unknown()])),
    SpeechMarkTypes: t.Optional(t.Intersect([SpeechMarkTypeListSchema, t.Unknown()])),
    TextType: t.Optional(t.Intersect([TextTypeSchema, t.Unknown()])),
    VoiceId: t.Optional(t.Intersect([VoiceIdSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  },
  { description: 'SynthesisTask object that provides information about a speech synthesis task.' },
)

export const GetSpeechSynthesisTaskOutputSchema = t.Object({
  SynthesisTask: t.Optional(t.Intersect([SynthesisTaskSchema, t.Unknown()])),
})

export const InvalidTaskIdExceptionSchema = t.Unknown()

export const SynthesisTaskNotFoundExceptionSchema = t.Unknown()

export const LexiconDescriptionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([LexiconNameSchema, t.Unknown()])),
    Attributes: t.Optional(t.Intersect([LexiconAttributesSchema, t.Unknown()])),
  },
  { description: 'Describes the content of the lexicon.' },
)

export const LexiconDescriptionListSchema = t.Array(LexiconDescriptionSchema)

export const ListLexiconsOutputSchema = t.Object(
  {
    Lexicons: t.Optional(t.Intersect([LexiconDescriptionListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  {
    example: {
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
  },
)

export const SynthesisTasksSchema = t.Array(SynthesisTaskSchema)

export const ListSpeechSynthesisTasksOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  SynthesisTasks: t.Optional(t.Intersect([SynthesisTasksSchema, t.Unknown()])),
})

export const PutLexiconOutputSchema = t.Object({}, { example: {} })

export const InvalidLexiconExceptionSchema = t.Unknown()

export const UnsupportedPlsAlphabetExceptionSchema = t.Unknown()

export const UnsupportedPlsLanguageExceptionSchema = t.Unknown()

export const LexiconSizeExceededExceptionSchema = t.Unknown()

export const MaxLexemeLengthExceededExceptionSchema = t.Unknown()

export const MaxLexiconsNumberExceededExceptionSchema = t.Unknown()

export const StartSpeechSynthesisTaskOutputSchema = t.Object({
  SynthesisTask: t.Optional(t.Intersect([SynthesisTaskSchema, t.Unknown()])),
})

export const TextLengthExceededExceptionSchema = t.Unknown()

export const InvalidS3BucketExceptionSchema = t.Unknown()

export const InvalidS3KeyExceptionSchema = t.Unknown()

export const InvalidSampleRateExceptionSchema = t.Unknown()

export const InvalidSnsTopicArnExceptionSchema = t.Unknown()

export const InvalidSsmlExceptionSchema = t.Unknown()

export const EngineNotSupportedExceptionSchema = t.Unknown()

export const MarksNotSupportedForFormatExceptionSchema = t.Unknown()

export const SsmlMarksNotSupportedForTextTypeExceptionSchema = t.Unknown()

export const LanguageNotSupportedExceptionSchema = t.Unknown()

export const AudioStreamSchema = t.String()

export const SynthesizeSpeechOutputSchema = t.Object(
  { AudioStream: t.Optional(t.Intersect([AudioStreamSchema, t.Unknown()])) },
  { example: { AudioStream: 'TEXT', ContentType: 'audio/mpeg', RequestCharacters: 37 } },
)

export const ContentTypeSchema = t.String()

export const DeleteLexiconInputSchema = t.Object({}, { title: 'DeleteLexiconInput' })

export const IncludeAdditionalLanguageCodesSchema = t.Boolean()

export const DescribeVoicesInputSchema = t.Object({}, { title: 'DescribeVoicesInput' })

export const GetLexiconInputSchema = t.Object({}, { title: 'GetLexiconInput' })

export const GetSpeechSynthesisTaskInputSchema = t.Object(
  {},
  { title: 'GetSpeechSynthesisTaskInput' },
)

export const ListLexiconsInputSchema = t.Object({}, { title: 'ListLexiconsInput' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListSpeechSynthesisTasksInputSchema = t.Object(
  {},
  { title: 'ListSpeechSynthesisTasksInput' },
)

export const OutputS3BucketNameSchema = t.String({
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
})

export const OutputS3KeyPrefixSchema = t.String({
  pattern: "^[0-9a-zA-Z\\/\\!\\-_\\.\\*\\'\\(\\):;\\$@=+\\,\\?&]{0,800}$",
})

export const PutLexiconInputSchema = t.Object(
  { Content: t.Intersect([LexiconContentSchema, t.Unknown()]) },
  { title: 'PutLexiconInput' },
)

export const TextSchema = t.String()

export const StartSpeechSynthesisTaskInputSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([EngineSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LexiconNames: t.Optional(t.Intersect([LexiconNameListSchema, t.Unknown()])),
    OutputFormat: t.Intersect([OutputFormatSchema, t.Unknown()]),
    OutputS3BucketName: t.Intersect([OutputS3BucketNameSchema, t.Unknown()]),
    OutputS3KeyPrefix: t.Optional(t.Intersect([OutputS3KeyPrefixSchema, t.Unknown()])),
    SampleRate: t.Optional(t.Intersect([SampleRateSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([SnsTopicArnSchema, t.Unknown()])),
    SpeechMarkTypes: t.Optional(t.Intersect([SpeechMarkTypeListSchema, t.Unknown()])),
    Text: t.Intersect([TextSchema, t.Unknown()]),
    TextType: t.Optional(t.Intersect([TextTypeSchema, t.Unknown()])),
    VoiceId: t.Intersect([VoiceIdSchema, t.Unknown()]),
  },
  { title: 'StartSpeechSynthesisTaskInput' },
)

export const SynthesizeSpeechInputSchema = t.Object(
  {
    Engine: t.Optional(t.Intersect([EngineSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LexiconNames: t.Optional(t.Intersect([LexiconNameListSchema, t.Unknown()])),
    OutputFormat: t.Intersect([OutputFormatSchema, t.Unknown()]),
    SampleRate: t.Optional(t.Intersect([SampleRateSchema, t.Unknown()])),
    SpeechMarkTypes: t.Optional(t.Intersect([SpeechMarkTypeListSchema, t.Unknown()])),
    Text: t.Intersect([TextSchema, t.Unknown()]),
    TextType: t.Optional(t.Intersect([TextTypeSchema, t.Unknown()])),
    VoiceId: t.Intersect([VoiceIdSchema, t.Unknown()]),
  },
  { title: 'SynthesizeSpeechInput' },
)
