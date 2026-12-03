import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DeleteLexiconOutputSchema = Type.Object(
  {},
  { ref: 'DeleteLexiconOutput', examples: [{}] },
)

export type DeleteLexiconOutput = Static<typeof DeleteLexiconOutputSchema>

export const LexiconNotFoundExceptionSchema = Type.Any({ ref: 'LexiconNotFoundException' })

export type LexiconNotFoundException = Static<typeof LexiconNotFoundExceptionSchema>

export const ServiceFailureExceptionSchema = Type.Any({ ref: 'ServiceFailureException' })

export type ServiceFailureException = Static<typeof ServiceFailureExceptionSchema>

export const GenderSchema = Type.Union([Type.Literal('Female'), Type.Literal('Male')], {
  ref: 'Gender',
})

export type Gender = Static<typeof GenderSchema>

export const VoiceIdSchema = Type.Union(
  [
    Type.Literal('Aditi'),
    Type.Literal('Amy'),
    Type.Literal('Astrid'),
    Type.Literal('Bianca'),
    Type.Literal('Brian'),
    Type.Literal('Camila'),
    Type.Literal('Carla'),
    Type.Literal('Carmen'),
    Type.Literal('Celine'),
    Type.Literal('Chantal'),
    Type.Literal('Conchita'),
    Type.Literal('Cristiano'),
    Type.Literal('Dora'),
    Type.Literal('Emma'),
    Type.Literal('Enrique'),
    Type.Literal('Ewa'),
    Type.Literal('Filiz'),
    Type.Literal('Gabrielle'),
    Type.Literal('Geraint'),
    Type.Literal('Giorgio'),
    Type.Literal('Gwyneth'),
    Type.Literal('Hans'),
    Type.Literal('Ines'),
    Type.Literal('Ivy'),
    Type.Literal('Jacek'),
    Type.Literal('Jan'),
    Type.Literal('Joanna'),
    Type.Literal('Joey'),
    Type.Literal('Justin'),
    Type.Literal('Karl'),
    Type.Literal('Kendra'),
    Type.Literal('Kevin'),
    Type.Literal('Kimberly'),
    Type.Literal('Lea'),
    Type.Literal('Liv'),
    Type.Literal('Lotte'),
    Type.Literal('Lucia'),
    Type.Literal('Lupe'),
    Type.Literal('Mads'),
    Type.Literal('Maja'),
    Type.Literal('Marlene'),
    Type.Literal('Mathieu'),
    Type.Literal('Matthew'),
    Type.Literal('Maxim'),
    Type.Literal('Mia'),
    Type.Literal('Miguel'),
    Type.Literal('Mizuki'),
    Type.Literal('Naja'),
    Type.Literal('Nicole'),
    Type.Literal('Olivia'),
    Type.Literal('Penelope'),
    Type.Literal('Raveena'),
    Type.Literal('Ricardo'),
    Type.Literal('Ruben'),
    Type.Literal('Russell'),
    Type.Literal('Salli'),
    Type.Literal('Seoyeon'),
    Type.Literal('Takumi'),
    Type.Literal('Tatyana'),
    Type.Literal('Vicki'),
    Type.Literal('Vitoria'),
    Type.Literal('Zeina'),
    Type.Literal('Zhiyu'),
    Type.Literal('Aria'),
    Type.Literal('Ayanda'),
    Type.Literal('Arlet'),
    Type.Literal('Hannah'),
    Type.Literal('Arthur'),
    Type.Literal('Daniel'),
    Type.Literal('Liam'),
    Type.Literal('Pedro'),
    Type.Literal('Kajal'),
    Type.Literal('Hiujin'),
    Type.Literal('Laura'),
    Type.Literal('Elin'),
    Type.Literal('Ida'),
    Type.Literal('Suvi'),
    Type.Literal('Ola'),
    Type.Literal('Hala'),
    Type.Literal('Andres'),
    Type.Literal('Sergio'),
    Type.Literal('Remi'),
    Type.Literal('Adriano'),
    Type.Literal('Thiago'),
    Type.Literal('Ruth'),
    Type.Literal('Stephen'),
    Type.Literal('Kazuha'),
    Type.Literal('Tomoko'),
    Type.Literal('Niamh'),
    Type.Literal('Sofie'),
    Type.Literal('Lisa'),
    Type.Literal('Isabelle'),
  ],
  { ref: 'VoiceId' },
)

export type VoiceId = Static<typeof VoiceIdSchema>

export const LanguageCodeSchema = Type.Union(
  [
    Type.Literal('arb'),
    Type.Literal('cmn-CN'),
    Type.Literal('cy-GB'),
    Type.Literal('da-DK'),
    Type.Literal('de-DE'),
    Type.Literal('en-AU'),
    Type.Literal('en-GB'),
    Type.Literal('en-GB-WLS'),
    Type.Literal('en-IN'),
    Type.Literal('en-US'),
    Type.Literal('es-ES'),
    Type.Literal('es-MX'),
    Type.Literal('es-US'),
    Type.Literal('fr-CA'),
    Type.Literal('fr-FR'),
    Type.Literal('is-IS'),
    Type.Literal('it-IT'),
    Type.Literal('ja-JP'),
    Type.Literal('hi-IN'),
    Type.Literal('ko-KR'),
    Type.Literal('nb-NO'),
    Type.Literal('nl-NL'),
    Type.Literal('pl-PL'),
    Type.Literal('pt-BR'),
    Type.Literal('pt-PT'),
    Type.Literal('ro-RO'),
    Type.Literal('ru-RU'),
    Type.Literal('sv-SE'),
    Type.Literal('tr-TR'),
    Type.Literal('en-NZ'),
    Type.Literal('en-ZA'),
    Type.Literal('ca-ES'),
    Type.Literal('de-AT'),
    Type.Literal('yue-CN'),
    Type.Literal('ar-AE'),
    Type.Literal('fi-FI'),
    Type.Literal('en-IE'),
    Type.Literal('nl-BE'),
    Type.Literal('fr-BE'),
  ],
  { ref: 'LanguageCode' },
)

export type LanguageCode = Static<typeof LanguageCodeSchema>

export const LanguageNameSchema = Type.String({ ref: 'LanguageName' })

export type LanguageName = Static<typeof LanguageNameSchema>

export const VoiceNameSchema = Type.String({ ref: 'VoiceName' })

export type VoiceName = Static<typeof VoiceNameSchema>

export const LanguageCodeListSchema = Type.Array(LanguageCodeSchema, { ref: 'LanguageCodeList' })

export type LanguageCodeList = Static<typeof LanguageCodeListSchema>

export const EngineSchema = Type.Union([Type.Literal('standard'), Type.Literal('neural')], {
  ref: 'Engine',
})

export type Engine = Static<typeof EngineSchema>

export const EngineListSchema = Type.Array(EngineSchema, { ref: 'EngineList' })

export type EngineList = Static<typeof EngineListSchema>

export const VoiceSchema = Type.Object(
  {
    Gender: Type.Optional(
      Type.Intersect([GenderSchema, Type.Any({ description: 'Gender of the voice.' })]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        VoiceIdSchema,
        Type.Any({
          description:
            'Amazon Polly assigned voice ID. This is the ID that you specify when calling the <code>SynthesizeSpeech</code> operation.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'Language code of the voice.' }),
      ]),
    ),
    LanguageName: Type.Optional(
      Type.Intersect([
        LanguageNameSchema,
        Type.Any({ description: 'Human readable name of the language in English.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        VoiceNameSchema,
        Type.Any({
          description:
            'Name of the voice (for example, Salli, Kendra, etc.). This provides a human readable voice name that you might display in your application.',
        }),
      ]),
    ),
    AdditionalLanguageCodes: Type.Optional(
      Type.Intersect([
        LanguageCodeListSchema,
        Type.Any({
          description:
            '<p>Additional codes for languages available for the specified voice in addition to its default language. </p> <p>For example, the default language for Aditi is Indian English (en-IN) because it was first used for that language. Since Aditi is bilingual and fluent in both Indian English and Hindi, this parameter would show the code <code>hi-IN</code>.</p>',
        }),
      ]),
    ),
    SupportedEngines: Type.Optional(
      Type.Intersect([
        EngineListSchema,
        Type.Any({
          description:
            'Specifies which engines (<code>standard</code> or <code>neural</code>) that are supported by a given voice.',
        }),
      ]),
    ),
  },
  { ref: 'Voice', description: 'Description of the voice.' },
)

export type Voice = Static<typeof VoiceSchema>

export const VoiceListSchema = Type.Array(VoiceSchema, { ref: 'VoiceList' })

export type VoiceList = Static<typeof VoiceListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 0, maxLength: 4096 })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeVoicesOutputSchema = Type.Object(
  {
    Voices: Type.Optional(
      Type.Intersect([
        VoiceListSchema,
        Type.Any({ description: 'A list of voices with their properties.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use in the next request to continue the listing of voices. <code>NextToken</code> is returned only if the response is truncated.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeVoicesOutput',
    examples: [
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
  },
)

export type DescribeVoicesOutput = Static<typeof DescribeVoicesOutputSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const LexiconContentSchema = Type.String({ ref: 'LexiconContent' })

export type LexiconContent = Static<typeof LexiconContentSchema>

export const LexiconNameSchema = Type.String({ ref: 'LexiconName', pattern: '[0-9A-Za-z]{1,20}' })

export type LexiconName = Static<typeof LexiconNameSchema>

export const LexiconSchema = Type.Object(
  {
    Content: Type.Optional(
      Type.Intersect([
        LexiconContentSchema,
        Type.Any({
          description:
            'Lexicon content in string format. The content of a lexicon must be in PLS format.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([LexiconNameSchema, Type.Any({ description: 'Name of the lexicon.' })]),
    ),
  },
  {
    ref: 'Lexicon',
    description:
      'Provides lexicon name and lexicon content in string format. For more information, see <a href="https://www.w3.org/TR/pronunciation-lexicon/">Pronunciation Lexicon Specification (PLS) Version 1.0</a>.',
  },
)

export type Lexicon = Static<typeof LexiconSchema>

export const AlphabetSchema = Type.String({ ref: 'Alphabet' })

export type Alphabet = Static<typeof AlphabetSchema>

export const LastModifiedSchema = Type.String({ ref: 'LastModified', format: 'date-time' })

export type LastModified = Static<typeof LastModifiedSchema>

export const LexiconArnSchema = Type.String({ ref: 'LexiconArn' })

export type LexiconArn = Static<typeof LexiconArnSchema>

export const LexemesCountSchema = Type.Integer({ ref: 'LexemesCount' })

export type LexemesCount = Static<typeof LexemesCountSchema>

export const SizeSchema = Type.Integer({ ref: 'Size' })

export type Size = Static<typeof SizeSchema>

export const LexiconAttributesSchema = Type.Object(
  {
    Alphabet: Type.Optional(
      Type.Intersect([
        AlphabetSchema,
        Type.Any({
          description:
            'Phonetic alphabet used in the lexicon. Valid values are <code>ipa</code> and <code>x-sampa</code>.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'Language code that the lexicon applies to. A lexicon with a language code such as "en" would be applied to all English languages (en-GB, en-US, en-AUS, en-WLS, and so on.',
        }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        LastModifiedSchema,
        Type.Any({ description: 'Date lexicon was last modified (a timestamp value).' }),
      ]),
    ),
    LexiconArn: Type.Optional(
      Type.Intersect([
        LexiconArnSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the lexicon.' }),
      ]),
    ),
    LexemesCount: Type.Optional(
      Type.Intersect([
        LexemesCountSchema,
        Type.Any({ description: 'Number of lexemes in the lexicon.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        SizeSchema,
        Type.Any({ description: 'Total size of the lexicon, in characters.' }),
      ]),
    ),
  },
  {
    ref: 'LexiconAttributes',
    description:
      'Contains metadata describing the lexicon such as the number of lexemes, language code, and so on. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
  },
)

export type LexiconAttributes = Static<typeof LexiconAttributesSchema>

export const GetLexiconOutputSchema = Type.Object(
  {
    Lexicon: Type.Optional(
      Type.Intersect([
        LexiconSchema,
        Type.Any({
          description: 'Lexicon object that provides name and the string content of the lexicon. ',
        }),
      ]),
    ),
    LexiconAttributes: Type.Optional(
      Type.Intersect([
        LexiconAttributesSchema,
        Type.Any({
          description:
            'Metadata of the lexicon, including phonetic alphabetic used, language code, lexicon ARN, number of lexemes defined in the lexicon, and size of lexicon in bytes.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetLexiconOutput',
    examples: [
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
  },
)

export type GetLexiconOutput = Static<typeof GetLexiconOutputSchema>

export const TaskIdSchema = Type.String({ ref: 'TaskId', pattern: '^[a-zA-Z0-9_-]{1,100}$' })

export type TaskId = Static<typeof TaskIdSchema>

export const TaskStatusSchema = Type.Union(
  [
    Type.Literal('scheduled'),
    Type.Literal('inProgress'),
    Type.Literal('completed'),
    Type.Literal('failed'),
  ],
  { ref: 'TaskStatus' },
)

export type TaskStatus = Static<typeof TaskStatusSchema>

export const TaskStatusReasonSchema = Type.String({ ref: 'TaskStatusReason' })

export type TaskStatusReason = Static<typeof TaskStatusReasonSchema>

export const OutputUriSchema = Type.String({ ref: 'OutputUri' })

export type OutputUri = Static<typeof OutputUriSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const RequestCharactersSchema = Type.Integer({ ref: 'RequestCharacters' })

export type RequestCharacters = Static<typeof RequestCharactersSchema>

export const SnsTopicArnSchema = Type.String({
  ref: 'SnsTopicArn',
  pattern: '^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\\d{12}:[a-zA-Z0-9_-]{1,256}$',
})

export type SnsTopicArn = Static<typeof SnsTopicArnSchema>

export const LexiconNameListSchema = Type.Array(LexiconNameSchema, {
  ref: 'LexiconNameList',
  maxItems: 5,
})

export type LexiconNameList = Static<typeof LexiconNameListSchema>

export const OutputFormatSchema = Type.Union(
  [Type.Literal('json'), Type.Literal('mp3'), Type.Literal('ogg_vorbis'), Type.Literal('pcm')],
  { ref: 'OutputFormat' },
)

export type OutputFormat = Static<typeof OutputFormatSchema>

export const SampleRateSchema = Type.String({ ref: 'SampleRate' })

export type SampleRate = Static<typeof SampleRateSchema>

export const SpeechMarkTypeSchema = Type.Union(
  [Type.Literal('sentence'), Type.Literal('ssml'), Type.Literal('viseme'), Type.Literal('word')],
  { ref: 'SpeechMarkType' },
)

export type SpeechMarkType = Static<typeof SpeechMarkTypeSchema>

export const SpeechMarkTypeListSchema = Type.Array(SpeechMarkTypeSchema, {
  ref: 'SpeechMarkTypeList',
  maxItems: 4,
})

export type SpeechMarkTypeList = Static<typeof SpeechMarkTypeListSchema>

export const TextTypeSchema = Type.Union([Type.Literal('ssml'), Type.Literal('text')], {
  ref: 'TextType',
})

export type TextType = Static<typeof TextTypeSchema>

export const SynthesisTaskSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([
        EngineSchema,
        Type.Any({
          description:
            'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
        }),
      ]),
    ),
    TaskId: Type.Optional(
      Type.Intersect([
        TaskIdSchema,
        Type.Any({
          description: 'The Amazon Polly generated identifier for a speech synthesis task.',
        }),
      ]),
    ),
    TaskStatus: Type.Optional(
      Type.Intersect([
        TaskStatusSchema,
        Type.Any({ description: 'Current status of the individual speech synthesis task.' }),
      ]),
    ),
    TaskStatusReason: Type.Optional(
      Type.Intersect([
        TaskStatusReasonSchema,
        Type.Any({
          description:
            'Reason for the current status of a specific speech synthesis task, including errors if the task has failed.',
        }),
      ]),
    ),
    OutputUri: Type.Optional(
      Type.Intersect([
        OutputUriSchema,
        Type.Any({ description: 'Pathway for the output speech file.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Timestamp for the time the synthesis task was started.' }),
      ]),
    ),
    RequestCharacters: Type.Optional(
      Type.Intersect([
        RequestCharactersSchema,
        Type.Any({ description: 'Number of billable characters synthesized.' }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        SnsTopicArnSchema,
        Type.Any({
          description:
            'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
        }),
      ]),
    ),
    LexiconNames: Type.Optional(
      Type.Intersect([
        LexiconNameListSchema,
        Type.Any({
          description:
            'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
        }),
      ]),
    ),
    OutputFormat: Type.Optional(
      Type.Intersect([
        OutputFormatSchema,
        Type.Any({
          description:
            'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
        }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        SampleRateSchema,
        Type.Any({
          description:
            '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        }),
      ]),
    ),
    SpeechMarkTypes: Type.Optional(
      Type.Intersect([
        SpeechMarkTypeListSchema,
        Type.Any({ description: 'The type of speech marks returned for the input text.' }),
      ]),
    ),
    TextType: Type.Optional(
      Type.Intersect([
        TextTypeSchema,
        Type.Any({
          description:
            'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
        }),
      ]),
    ),
    VoiceId: Type.Optional(
      Type.Intersect([
        VoiceIdSchema,
        Type.Any({ description: 'Voice ID to use for the synthesis. ' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>Optional language code for a synthesis task. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SynthesisTask',
    description: 'SynthesisTask object that provides information about a speech synthesis task.',
  },
)

export type SynthesisTask = Static<typeof SynthesisTaskSchema>

export const GetSpeechSynthesisTaskOutputSchema = Type.Object(
  {
    SynthesisTask: Type.Optional(
      Type.Intersect([
        SynthesisTaskSchema,
        Type.Any({
          description:
            'SynthesisTask object that provides information from the requested task, including output format, creation time, task status, and so on.',
        }),
      ]),
    ),
  },
  { ref: 'GetSpeechSynthesisTaskOutput' },
)

export type GetSpeechSynthesisTaskOutput = Static<typeof GetSpeechSynthesisTaskOutputSchema>

export const InvalidTaskIdExceptionSchema = Type.Any({ ref: 'InvalidTaskIdException' })

export type InvalidTaskIdException = Static<typeof InvalidTaskIdExceptionSchema>

export const SynthesisTaskNotFoundExceptionSchema = Type.Any({
  ref: 'SynthesisTaskNotFoundException',
})

export type SynthesisTaskNotFoundException = Static<typeof SynthesisTaskNotFoundExceptionSchema>

export const LexiconDescriptionSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([LexiconNameSchema, Type.Any({ description: 'Name of the lexicon.' })]),
    ),
    Attributes: Type.Optional(
      Type.Intersect([
        LexiconAttributesSchema,
        Type.Any({ description: 'Provides lexicon metadata.' }),
      ]),
    ),
  },
  { ref: 'LexiconDescription', description: 'Describes the content of the lexicon.' },
)

export type LexiconDescription = Static<typeof LexiconDescriptionSchema>

export const LexiconDescriptionListSchema = Type.Array(LexiconDescriptionSchema, {
  ref: 'LexiconDescriptionList',
})

export type LexiconDescriptionList = Static<typeof LexiconDescriptionListSchema>

export const ListLexiconsOutputSchema = Type.Object(
  {
    Lexicons: Type.Optional(
      Type.Intersect([
        LexiconDescriptionListSchema,
        Type.Any({ description: 'A list of lexicon names and attributes.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use in the next request to continue the listing of lexicons. <code>NextToken</code> is returned only if the response is truncated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListLexiconsOutput',
    examples: [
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
  },
)

export type ListLexiconsOutput = Static<typeof ListLexiconsOutputSchema>

export const SynthesisTasksSchema = Type.Array(SynthesisTaskSchema, { ref: 'SynthesisTasks' })

export type SynthesisTasks = Static<typeof SynthesisTasksSchema>

export const ListSpeechSynthesisTasksOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque pagination token returned from the previous List operation in this request. If present, this indicates where to continue the listing.',
        }),
      ]),
    ),
    SynthesisTasks: Type.Optional(
      Type.Intersect([
        SynthesisTasksSchema,
        Type.Any({
          description:
            'List of SynthesisTask objects that provides information from the specified task in the list request, including output format, creation time, task status, and so on.',
        }),
      ]),
    ),
  },
  { ref: 'ListSpeechSynthesisTasksOutput' },
)

export type ListSpeechSynthesisTasksOutput = Static<typeof ListSpeechSynthesisTasksOutputSchema>

export const PutLexiconOutputSchema = Type.Object({}, { ref: 'PutLexiconOutput', examples: [{}] })

export type PutLexiconOutput = Static<typeof PutLexiconOutputSchema>

export const InvalidLexiconExceptionSchema = Type.Any({ ref: 'InvalidLexiconException' })

export type InvalidLexiconException = Static<typeof InvalidLexiconExceptionSchema>

export const UnsupportedPlsAlphabetExceptionSchema = Type.Any({
  ref: 'UnsupportedPlsAlphabetException',
})

export type UnsupportedPlsAlphabetException = Static<typeof UnsupportedPlsAlphabetExceptionSchema>

export const UnsupportedPlsLanguageExceptionSchema = Type.Any({
  ref: 'UnsupportedPlsLanguageException',
})

export type UnsupportedPlsLanguageException = Static<typeof UnsupportedPlsLanguageExceptionSchema>

export const LexiconSizeExceededExceptionSchema = Type.Any({ ref: 'LexiconSizeExceededException' })

export type LexiconSizeExceededException = Static<typeof LexiconSizeExceededExceptionSchema>

export const MaxLexemeLengthExceededExceptionSchema = Type.Any({
  ref: 'MaxLexemeLengthExceededException',
})

export type MaxLexemeLengthExceededException = Static<typeof MaxLexemeLengthExceededExceptionSchema>

export const MaxLexiconsNumberExceededExceptionSchema = Type.Any({
  ref: 'MaxLexiconsNumberExceededException',
})

export type MaxLexiconsNumberExceededException = Static<
  typeof MaxLexiconsNumberExceededExceptionSchema
>

export const StartSpeechSynthesisTaskOutputSchema = Type.Object(
  {
    SynthesisTask: Type.Optional(
      Type.Intersect([
        SynthesisTaskSchema,
        Type.Any({
          description:
            'SynthesisTask object that provides information and attributes about a newly submitted speech synthesis task.',
        }),
      ]),
    ),
  },
  { ref: 'StartSpeechSynthesisTaskOutput' },
)

export type StartSpeechSynthesisTaskOutput = Static<typeof StartSpeechSynthesisTaskOutputSchema>

export const TextLengthExceededExceptionSchema = Type.Any({ ref: 'TextLengthExceededException' })

export type TextLengthExceededException = Static<typeof TextLengthExceededExceptionSchema>

export const InvalidS3BucketExceptionSchema = Type.Any({ ref: 'InvalidS3BucketException' })

export type InvalidS3BucketException = Static<typeof InvalidS3BucketExceptionSchema>

export const InvalidS3KeyExceptionSchema = Type.Any({ ref: 'InvalidS3KeyException' })

export type InvalidS3KeyException = Static<typeof InvalidS3KeyExceptionSchema>

export const InvalidSampleRateExceptionSchema = Type.Any({ ref: 'InvalidSampleRateException' })

export type InvalidSampleRateException = Static<typeof InvalidSampleRateExceptionSchema>

export const InvalidSnsTopicArnExceptionSchema = Type.Any({ ref: 'InvalidSnsTopicArnException' })

export type InvalidSnsTopicArnException = Static<typeof InvalidSnsTopicArnExceptionSchema>

export const InvalidSsmlExceptionSchema = Type.Any({ ref: 'InvalidSsmlException' })

export type InvalidSsmlException = Static<typeof InvalidSsmlExceptionSchema>

export const EngineNotSupportedExceptionSchema = Type.Any({ ref: 'EngineNotSupportedException' })

export type EngineNotSupportedException = Static<typeof EngineNotSupportedExceptionSchema>

export const MarksNotSupportedForFormatExceptionSchema = Type.Any({
  ref: 'MarksNotSupportedForFormatException',
})

export type MarksNotSupportedForFormatException = Static<
  typeof MarksNotSupportedForFormatExceptionSchema
>

export const SsmlMarksNotSupportedForTextTypeExceptionSchema = Type.Any({
  ref: 'SsmlMarksNotSupportedForTextTypeException',
})

export type SsmlMarksNotSupportedForTextTypeException = Static<
  typeof SsmlMarksNotSupportedForTextTypeExceptionSchema
>

export const LanguageNotSupportedExceptionSchema = Type.Any({
  ref: 'LanguageNotSupportedException',
})

export type LanguageNotSupportedException = Static<typeof LanguageNotSupportedExceptionSchema>

export const AudioStreamSchema = Type.String({ ref: 'AudioStream' })

export type AudioStream = Static<typeof AudioStreamSchema>

export const SynthesizeSpeechOutputSchema = Type.Object(
  {
    AudioStream: Type.Optional(
      Type.Intersect([
        AudioStreamSchema,
        Type.Any({ description: ' Stream containing the synthesized speech. ' }),
      ]),
    ),
  },
  {
    ref: 'SynthesizeSpeechOutput',
    examples: [{ AudioStream: 'TEXT', ContentType: 'audio/mpeg', RequestCharacters: 37 }],
  },
)

export type SynthesizeSpeechOutput = Static<typeof SynthesizeSpeechOutputSchema>

export const ContentTypeSchema = Type.String({ ref: 'ContentType' })

export type ContentType = Static<typeof ContentTypeSchema>

export const DeleteLexiconInputSchema = Type.Object({}, { ref: 'DeleteLexiconInput' })

export type DeleteLexiconInput = Static<typeof DeleteLexiconInputSchema>

export const IncludeAdditionalLanguageCodesSchema = Type.Boolean({
  ref: 'IncludeAdditionalLanguageCodes',
})

export type IncludeAdditionalLanguageCodes = Static<typeof IncludeAdditionalLanguageCodesSchema>

export const DescribeVoicesInputSchema = Type.Object({}, { ref: 'DescribeVoicesInput' })

export type DescribeVoicesInput = Static<typeof DescribeVoicesInputSchema>

export const GetLexiconInputSchema = Type.Object({}, { ref: 'GetLexiconInput' })

export type GetLexiconInput = Static<typeof GetLexiconInputSchema>

export const GetSpeechSynthesisTaskInputSchema = Type.Object(
  {},
  { ref: 'GetSpeechSynthesisTaskInput' },
)

export type GetSpeechSynthesisTaskInput = Static<typeof GetSpeechSynthesisTaskInputSchema>

export const ListLexiconsInputSchema = Type.Object({}, { ref: 'ListLexiconsInput' })

export type ListLexiconsInput = Static<typeof ListLexiconsInputSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListSpeechSynthesisTasksInputSchema = Type.Object(
  {},
  { ref: 'ListSpeechSynthesisTasksInput' },
)

export type ListSpeechSynthesisTasksInput = Static<typeof ListSpeechSynthesisTasksInputSchema>

export const OutputS3BucketNameSchema = Type.String({
  ref: 'OutputS3BucketName',
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
})

export type OutputS3BucketName = Static<typeof OutputS3BucketNameSchema>

export const OutputS3KeyPrefixSchema = Type.String({
  ref: 'OutputS3KeyPrefix',
  pattern: "^[0-9a-zA-Z\\/\\!\\-_\\.\\*\\'\\(\\):;\\$@=+\\,\\?&]{0,800}$",
})

export type OutputS3KeyPrefix = Static<typeof OutputS3KeyPrefixSchema>

export const PutLexiconInputSchema = Type.Object(
  {
    Content: Type.Intersect([
      LexiconContentSchema,
      Type.Any({ description: 'Content of the PLS lexicon as string data.' }),
    ]),
  },
  { ref: 'PutLexiconInput' },
)

export type PutLexiconInput = Static<typeof PutLexiconInputSchema>

export const TextSchema = Type.String({ ref: 'Text' })

export type Text = Static<typeof TextSchema>

export const StartSpeechSynthesisTaskInputSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([
        EngineSchema,
        Type.Any({
          description:
            'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        }),
      ]),
    ),
    LexiconNames: Type.Optional(
      Type.Intersect([
        LexiconNameListSchema,
        Type.Any({
          description:
            'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
        }),
      ]),
    ),
    OutputFormat: Type.Intersect([
      OutputFormatSchema,
      Type.Any({
        description:
          'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
      }),
    ]),
    OutputS3BucketName: Type.Intersect([
      OutputS3BucketNameSchema,
      Type.Any({ description: 'Amazon S3 bucket name to which the output file will be saved.' }),
    ]),
    OutputS3KeyPrefix: Type.Optional(
      Type.Intersect([
        OutputS3KeyPrefixSchema,
        Type.Any({ description: 'The Amazon S3 key prefix for the output speech file.' }),
      ]),
    ),
    SampleRate: Type.Optional(
      Type.Intersect([
        SampleRateSchema,
        Type.Any({
          description:
            '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        SnsTopicArnSchema,
        Type.Any({
          description:
            'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
        }),
      ]),
    ),
    SpeechMarkTypes: Type.Optional(
      Type.Intersect([
        SpeechMarkTypeListSchema,
        Type.Any({ description: 'The type of speech marks returned for the input text.' }),
      ]),
    ),
    Text: Type.Intersect([
      TextSchema,
      Type.Any({
        description:
          'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
      }),
    ]),
    TextType: Type.Optional(
      Type.Intersect([
        TextTypeSchema,
        Type.Any({
          description:
            'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
        }),
      ]),
    ),
    VoiceId: Type.Intersect([
      VoiceIdSchema,
      Type.Any({ description: 'Voice ID to use for the synthesis. ' }),
    ]),
  },
  { ref: 'StartSpeechSynthesisTaskInput' },
)

export type StartSpeechSynthesisTaskInput = Static<typeof StartSpeechSynthesisTaskInputSchema>

export const SynthesizeSpeechInputSchema = Type.Object(
  {
    Engine: Type.Optional(
      Type.Intersect([
        EngineSchema,
        Type.Any({
          description:
            '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        }),
      ]),
    ),
    LexiconNames: Type.Optional(
      Type.Intersect([
        LexiconNameListSchema,
        Type.Any({
          description:
            'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
        }),
      ]),
    ),
    OutputFormat: Type.Intersect([
      OutputFormatSchema,
      Type.Any({
        description:
          '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
      }),
    ]),
    SampleRate: Type.Optional(
      Type.Intersect([
        SampleRateSchema,
        Type.Any({
          description:
            '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        }),
      ]),
    ),
    SpeechMarkTypes: Type.Optional(
      Type.Intersect([
        SpeechMarkTypeListSchema,
        Type.Any({ description: 'The type of speech marks returned for the input text.' }),
      ]),
    ),
    Text: Type.Intersect([
      TextSchema,
      Type.Any({
        description:
          ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
      }),
    ]),
    TextType: Type.Optional(
      Type.Intersect([
        TextTypeSchema,
        Type.Any({
          description:
            ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
        }),
      ]),
    ),
    VoiceId: Type.Intersect([
      VoiceIdSchema,
      Type.Any({
        description:
          ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
      }),
    ]),
  },
  { ref: 'SynthesizeSpeechInput' },
)

export type SynthesizeSpeechInput = Static<typeof SynthesizeSpeechInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
