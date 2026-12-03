import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeleteLexiconOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type DeleteLexiconOutput = v.InferOutput<typeof DeleteLexiconOutputSchema>

export const LexiconNotFoundExceptionSchema = v.any()

export type LexiconNotFoundException = v.InferOutput<typeof LexiconNotFoundExceptionSchema>

export const ServiceFailureExceptionSchema = v.any()

export type ServiceFailureException = v.InferOutput<typeof ServiceFailureExceptionSchema>

export const GenderSchema = v.picklist(['Female', 'Male'])

export type Gender = v.InferOutput<typeof GenderSchema>

export const VoiceIdSchema = v.picklist([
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
])

export type VoiceId = v.InferOutput<typeof VoiceIdSchema>

export const LanguageCodeSchema = v.picklist([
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
])

export type LanguageCode = v.InferOutput<typeof LanguageCodeSchema>

export const LanguageNameSchema = v.string()

export type LanguageName = v.InferOutput<typeof LanguageNameSchema>

export const VoiceNameSchema = v.string()

export type VoiceName = v.InferOutput<typeof VoiceNameSchema>

export const LanguageCodeListSchema = v.array(LanguageCodeSchema)

export type LanguageCodeList = v.InferOutput<typeof LanguageCodeListSchema>

export const EngineSchema = v.picklist(['standard', 'neural'])

export type Engine = v.InferOutput<typeof EngineSchema>

export const EngineListSchema = v.array(EngineSchema)

export type EngineList = v.InferOutput<typeof EngineListSchema>

export const VoiceSchema = v.pipe(
  v.partial(
    v.object({
      Gender: v.intersect([GenderSchema, v.pipe(v.any(), v.description('Gender of the voice.'))]),
      Id: v.intersect([
        VoiceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Polly assigned voice ID. This is the ID that you specify when calling the <code>SynthesizeSpeech</code> operation.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(v.any(), v.description('Language code of the voice.')),
      ]),
      LanguageName: v.intersect([
        LanguageNameSchema,
        v.pipe(v.any(), v.description('Human readable name of the language in English.')),
      ]),
      Name: v.intersect([
        VoiceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the voice (for example, Salli, Kendra, etc.). This provides a human readable voice name that you might display in your application.',
          ),
        ),
      ]),
      AdditionalLanguageCodes: v.intersect([
        LanguageCodeListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Additional codes for languages available for the specified voice in addition to its default language. </p> <p>For example, the default language for Aditi is Indian English (en-IN) because it was first used for that language. Since Aditi is bilingual and fluent in both Indian English and Hindi, this parameter would show the code <code>hi-IN</code>.</p>',
          ),
        ),
      ]),
      SupportedEngines: v.intersect([
        EngineListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies which engines (<code>standard</code> or <code>neural</code>) that are supported by a given voice.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Description of the voice.'),
)

export type Voice = v.InferOutput<typeof VoiceSchema>

export const VoiceListSchema = v.array(VoiceSchema)

export type VoiceList = v.InferOutput<typeof VoiceListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeVoicesOutputSchema = v.pipe(
  v.partial(
    v.object({
      Voices: v.intersect([
        VoiceListSchema,
        v.pipe(v.any(), v.description('A list of voices with their properties.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use in the next request to continue the listing of voices. <code>NextToken</code> is returned only if the response is truncated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type DescribeVoicesOutput = v.InferOutput<typeof DescribeVoicesOutputSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const LexiconContentSchema = v.string()

export type LexiconContent = v.InferOutput<typeof LexiconContentSchema>

export const LexiconNameSchema = v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/))

export type LexiconName = v.InferOutput<typeof LexiconNameSchema>

export const LexiconSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.intersect([
        LexiconContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lexicon content in string format. The content of a lexicon must be in PLS format.',
          ),
        ),
      ]),
      Name: v.intersect([
        LexiconNameSchema,
        v.pipe(v.any(), v.description('Name of the lexicon.')),
      ]),
    }),
  ),
  v.description(
    'Provides lexicon name and lexicon content in string format. For more information, see <a href="https://www.w3.org/TR/pronunciation-lexicon/">Pronunciation Lexicon Specification (PLS) Version 1.0</a>.',
  ),
)

export type Lexicon = v.InferOutput<typeof LexiconSchema>

export const AlphabetSchema = v.string()

export type Alphabet = v.InferOutput<typeof AlphabetSchema>

export const LastModifiedSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type LastModified = v.InferOutput<typeof LastModifiedSchema>

export const LexiconArnSchema = v.string()

export type LexiconArn = v.InferOutput<typeof LexiconArnSchema>

export const LexemesCountSchema = v.pipe(v.number(), v.integer())

export type LexemesCount = v.InferOutput<typeof LexemesCountSchema>

export const SizeSchema = v.pipe(v.number(), v.integer())

export type Size = v.InferOutput<typeof SizeSchema>

export const LexiconAttributesSchema = v.pipe(
  v.partial(
    v.object({
      Alphabet: v.intersect([
        AlphabetSchema,
        v.pipe(
          v.any(),
          v.description(
            'Phonetic alphabet used in the lexicon. Valid values are <code>ipa</code> and <code>x-sampa</code>.',
          ),
        ),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Language code that the lexicon applies to. A lexicon with a language code such as "en" would be applied to all English languages (en-GB, en-US, en-AUS, en-WLS, and so on.',
          ),
        ),
      ]),
      LastModified: v.intersect([
        LastModifiedSchema,
        v.pipe(v.any(), v.description('Date lexicon was last modified (a timestamp value).')),
      ]),
      LexiconArn: v.intersect([
        LexiconArnSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the lexicon.')),
      ]),
      LexemesCount: v.intersect([
        LexemesCountSchema,
        v.pipe(v.any(), v.description('Number of lexemes in the lexicon.')),
      ]),
      Size: v.intersect([
        SizeSchema,
        v.pipe(v.any(), v.description('Total size of the lexicon, in characters.')),
      ]),
    }),
  ),
  v.description(
    'Contains metadata describing the lexicon such as the number of lexemes, language code, and so on. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
  ),
)

export type LexiconAttributes = v.InferOutput<typeof LexiconAttributesSchema>

export const GetLexiconOutputSchema = v.pipe(
  v.partial(
    v.object({
      Lexicon: v.intersect([
        LexiconSchema,
        v.pipe(
          v.any(),
          v.description(
            'Lexicon object that provides name and the string content of the lexicon. ',
          ),
        ),
      ]),
      LexiconAttributes: v.intersect([
        LexiconAttributesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Metadata of the lexicon, including phonetic alphabetic used, language code, lexicon ARN, number of lexemes defined in the lexicon, and size of lexicon in bytes.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type GetLexiconOutput = v.InferOutput<typeof GetLexiconOutputSchema>

export const TaskIdSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,100}$/))

export type TaskId = v.InferOutput<typeof TaskIdSchema>

export const TaskStatusSchema = v.picklist(['scheduled', 'inProgress', 'completed', 'failed'])

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const TaskStatusReasonSchema = v.string()

export type TaskStatusReason = v.InferOutput<typeof TaskStatusReasonSchema>

export const OutputUriSchema = v.string()

export type OutputUri = v.InferOutput<typeof OutputUriSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const RequestCharactersSchema = v.pipe(v.number(), v.integer())

export type RequestCharacters = v.InferOutput<typeof RequestCharactersSchema>

export const SnsTopicArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/),
)

export type SnsTopicArn = v.InferOutput<typeof SnsTopicArnSchema>

export const LexiconNameListSchema = v.pipe(v.array(LexiconNameSchema), v.maxLength(5))

export type LexiconNameList = v.InferOutput<typeof LexiconNameListSchema>

export const OutputFormatSchema = v.picklist(['json', 'mp3', 'ogg_vorbis', 'pcm'])

export type OutputFormat = v.InferOutput<typeof OutputFormatSchema>

export const SampleRateSchema = v.string()

export type SampleRate = v.InferOutput<typeof SampleRateSchema>

export const SpeechMarkTypeSchema = v.picklist(['sentence', 'ssml', 'viseme', 'word'])

export type SpeechMarkType = v.InferOutput<typeof SpeechMarkTypeSchema>

export const SpeechMarkTypeListSchema = v.pipe(v.array(SpeechMarkTypeSchema), v.maxLength(4))

export type SpeechMarkTypeList = v.InferOutput<typeof SpeechMarkTypeListSchema>

export const TextTypeSchema = v.picklist(['ssml', 'text'])

export type TextType = v.InferOutput<typeof TextTypeSchema>

export const SynthesisTaskSchema = v.pipe(
  v.partial(
    v.object({
      Engine: v.intersect([
        EngineSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
          ),
        ),
      ]),
      TaskId: v.intersect([
        TaskIdSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Polly generated identifier for a speech synthesis task.'),
        ),
      ]),
      TaskStatus: v.intersect([
        TaskStatusSchema,
        v.pipe(v.any(), v.description('Current status of the individual speech synthesis task.')),
      ]),
      TaskStatusReason: v.intersect([
        TaskStatusReasonSchema,
        v.pipe(
          v.any(),
          v.description(
            'Reason for the current status of a specific speech synthesis task, including errors if the task has failed.',
          ),
        ),
      ]),
      OutputUri: v.intersect([
        OutputUriSchema,
        v.pipe(v.any(), v.description('Pathway for the output speech file.')),
      ]),
      CreationTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Timestamp for the time the synthesis task was started.')),
      ]),
      RequestCharacters: v.intersect([
        RequestCharactersSchema,
        v.pipe(v.any(), v.description('Number of billable characters synthesized.')),
      ]),
      SnsTopicArn: v.intersect([
        SnsTopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
          ),
        ),
      ]),
      LexiconNames: v.intersect([
        LexiconNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
          ),
        ),
      ]),
      OutputFormat: v.intersect([
        OutputFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
          ),
        ),
      ]),
      SampleRate: v.intersect([
        SampleRateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
          ),
        ),
      ]),
      SpeechMarkTypes: v.intersect([
        SpeechMarkTypeListSchema,
        v.pipe(v.any(), v.description('The type of speech marks returned for the input text.')),
      ]),
      TextType: v.intersect([
        TextTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
          ),
        ),
      ]),
      VoiceId: v.intersect([
        VoiceIdSchema,
        v.pipe(v.any(), v.description('Voice ID to use for the synthesis. ')),
      ]),
      LanguageCode: v.intersect([
        LanguageCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional language code for a synthesis task. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('SynthesisTask object that provides information about a speech synthesis task.'),
)

export type SynthesisTask = v.InferOutput<typeof SynthesisTaskSchema>

export const GetSpeechSynthesisTaskOutputSchema = v.partial(
  v.object({
    SynthesisTask: v.intersect([
      SynthesisTaskSchema,
      v.pipe(
        v.any(),
        v.description(
          'SynthesisTask object that provides information from the requested task, including output format, creation time, task status, and so on.',
        ),
      ),
    ]),
  }),
)

export type GetSpeechSynthesisTaskOutput = v.InferOutput<typeof GetSpeechSynthesisTaskOutputSchema>

export const InvalidTaskIdExceptionSchema = v.any()

export type InvalidTaskIdException = v.InferOutput<typeof InvalidTaskIdExceptionSchema>

export const SynthesisTaskNotFoundExceptionSchema = v.any()

export type SynthesisTaskNotFoundException = v.InferOutput<
  typeof SynthesisTaskNotFoundExceptionSchema
>

export const LexiconDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        LexiconNameSchema,
        v.pipe(v.any(), v.description('Name of the lexicon.')),
      ]),
      Attributes: v.intersect([
        LexiconAttributesSchema,
        v.pipe(v.any(), v.description('Provides lexicon metadata.')),
      ]),
    }),
  ),
  v.description('Describes the content of the lexicon.'),
)

export type LexiconDescription = v.InferOutput<typeof LexiconDescriptionSchema>

export const LexiconDescriptionListSchema = v.array(LexiconDescriptionSchema)

export type LexiconDescriptionList = v.InferOutput<typeof LexiconDescriptionListSchema>

export const ListLexiconsOutputSchema = v.pipe(
  v.partial(
    v.object({
      Lexicons: v.intersect([
        LexiconDescriptionListSchema,
        v.pipe(v.any(), v.description('A list of lexicon names and attributes.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token to use in the next request to continue the listing of lexicons. <code>NextToken</code> is returned only if the response is truncated.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({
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
  }),
)

export type ListLexiconsOutput = v.InferOutput<typeof ListLexiconsOutputSchema>

export const SynthesisTasksSchema = v.array(SynthesisTaskSchema)

export type SynthesisTasks = v.InferOutput<typeof SynthesisTasksSchema>

export const ListSpeechSynthesisTasksOutputSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'An opaque pagination token returned from the previous List operation in this request. If present, this indicates where to continue the listing.',
        ),
      ),
    ]),
    SynthesisTasks: v.intersect([
      SynthesisTasksSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of SynthesisTask objects that provides information from the specified task in the list request, including output format, creation time, task status, and so on.',
        ),
      ),
    ]),
  }),
)

export type ListSpeechSynthesisTasksOutput = v.InferOutput<
  typeof ListSpeechSynthesisTasksOutputSchema
>

export const PutLexiconOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ examples: [{}] }),
)

export type PutLexiconOutput = v.InferOutput<typeof PutLexiconOutputSchema>

export const InvalidLexiconExceptionSchema = v.any()

export type InvalidLexiconException = v.InferOutput<typeof InvalidLexiconExceptionSchema>

export const UnsupportedPlsAlphabetExceptionSchema = v.any()

export type UnsupportedPlsAlphabetException = v.InferOutput<
  typeof UnsupportedPlsAlphabetExceptionSchema
>

export const UnsupportedPlsLanguageExceptionSchema = v.any()

export type UnsupportedPlsLanguageException = v.InferOutput<
  typeof UnsupportedPlsLanguageExceptionSchema
>

export const LexiconSizeExceededExceptionSchema = v.any()

export type LexiconSizeExceededException = v.InferOutput<typeof LexiconSizeExceededExceptionSchema>

export const MaxLexemeLengthExceededExceptionSchema = v.any()

export type MaxLexemeLengthExceededException = v.InferOutput<
  typeof MaxLexemeLengthExceededExceptionSchema
>

export const MaxLexiconsNumberExceededExceptionSchema = v.any()

export type MaxLexiconsNumberExceededException = v.InferOutput<
  typeof MaxLexiconsNumberExceededExceptionSchema
>

export const StartSpeechSynthesisTaskOutputSchema = v.partial(
  v.object({
    SynthesisTask: v.intersect([
      SynthesisTaskSchema,
      v.pipe(
        v.any(),
        v.description(
          'SynthesisTask object that provides information and attributes about a newly submitted speech synthesis task.',
        ),
      ),
    ]),
  }),
)

export type StartSpeechSynthesisTaskOutput = v.InferOutput<
  typeof StartSpeechSynthesisTaskOutputSchema
>

export const TextLengthExceededExceptionSchema = v.any()

export type TextLengthExceededException = v.InferOutput<typeof TextLengthExceededExceptionSchema>

export const InvalidS3BucketExceptionSchema = v.any()

export type InvalidS3BucketException = v.InferOutput<typeof InvalidS3BucketExceptionSchema>

export const InvalidS3KeyExceptionSchema = v.any()

export type InvalidS3KeyException = v.InferOutput<typeof InvalidS3KeyExceptionSchema>

export const InvalidSampleRateExceptionSchema = v.any()

export type InvalidSampleRateException = v.InferOutput<typeof InvalidSampleRateExceptionSchema>

export const InvalidSnsTopicArnExceptionSchema = v.any()

export type InvalidSnsTopicArnException = v.InferOutput<typeof InvalidSnsTopicArnExceptionSchema>

export const InvalidSsmlExceptionSchema = v.any()

export type InvalidSsmlException = v.InferOutput<typeof InvalidSsmlExceptionSchema>

export const EngineNotSupportedExceptionSchema = v.any()

export type EngineNotSupportedException = v.InferOutput<typeof EngineNotSupportedExceptionSchema>

export const MarksNotSupportedForFormatExceptionSchema = v.any()

export type MarksNotSupportedForFormatException = v.InferOutput<
  typeof MarksNotSupportedForFormatExceptionSchema
>

export const SsmlMarksNotSupportedForTextTypeExceptionSchema = v.any()

export type SsmlMarksNotSupportedForTextTypeException = v.InferOutput<
  typeof SsmlMarksNotSupportedForTextTypeExceptionSchema
>

export const LanguageNotSupportedExceptionSchema = v.any()

export type LanguageNotSupportedException = v.InferOutput<
  typeof LanguageNotSupportedExceptionSchema
>

export const AudioStreamSchema = v.string()

export type AudioStream = v.InferOutput<typeof AudioStreamSchema>

export const SynthesizeSpeechOutputSchema = v.pipe(
  v.partial(
    v.object({
      AudioStream: v.intersect([
        AudioStreamSchema,
        v.pipe(v.any(), v.description(' Stream containing the synthesized speech. ')),
      ]),
    }),
  ),
  v.metadata({
    examples: [{ AudioStream: 'TEXT', ContentType: 'audio/mpeg', RequestCharacters: 37 }],
  }),
)

export type SynthesizeSpeechOutput = v.InferOutput<typeof SynthesizeSpeechOutputSchema>

export const ContentTypeSchema = v.string()

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const DeleteLexiconInputSchema = v.partial(v.object({}))

export type DeleteLexiconInput = v.InferOutput<typeof DeleteLexiconInputSchema>

export const IncludeAdditionalLanguageCodesSchema = v.boolean()

export type IncludeAdditionalLanguageCodes = v.InferOutput<
  typeof IncludeAdditionalLanguageCodesSchema
>

export const DescribeVoicesInputSchema = v.partial(v.object({}))

export type DescribeVoicesInput = v.InferOutput<typeof DescribeVoicesInputSchema>

export const GetLexiconInputSchema = v.partial(v.object({}))

export type GetLexiconInput = v.InferOutput<typeof GetLexiconInputSchema>

export const GetSpeechSynthesisTaskInputSchema = v.partial(v.object({}))

export type GetSpeechSynthesisTaskInput = v.InferOutput<typeof GetSpeechSynthesisTaskInputSchema>

export const ListLexiconsInputSchema = v.partial(v.object({}))

export type ListLexiconsInput = v.InferOutput<typeof ListLexiconsInputSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListSpeechSynthesisTasksInputSchema = v.partial(v.object({}))

export type ListSpeechSynthesisTasksInput = v.InferOutput<
  typeof ListSpeechSynthesisTasksInputSchema
>

export const OutputS3BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/),
)

export type OutputS3BucketName = v.InferOutput<typeof OutputS3BucketNameSchema>

export const OutputS3KeyPrefixSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/),
)

export type OutputS3KeyPrefix = v.InferOutput<typeof OutputS3KeyPrefixSchema>

export const PutLexiconInputSchema = v.object({
  Content: v.intersect([
    LexiconContentSchema,
    v.pipe(v.any(), v.description('Content of the PLS lexicon as string data.')),
  ]),
})

export type PutLexiconInput = v.InferOutput<typeof PutLexiconInputSchema>

export const TextSchema = v.string()

export type Text = v.InferOutput<typeof TextSchema>

export const StartSpeechSynthesisTaskInputSchema = v.object({
  Engine: v.optional(
    v.intersect([
      EngineSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
        ),
      ),
    ]),
  ),
  LanguageCode: v.optional(
    v.intersect([
      LanguageCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        ),
      ),
    ]),
  ),
  LexiconNames: v.optional(
    v.intersect([
      LexiconNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
        ),
      ),
    ]),
  ),
  OutputFormat: v.intersect([
    OutputFormatSchema,
    v.pipe(
      v.any(),
      v.description(
        'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
      ),
    ),
  ]),
  OutputS3BucketName: v.intersect([
    OutputS3BucketNameSchema,
    v.pipe(v.any(), v.description('Amazon S3 bucket name to which the output file will be saved.')),
  ]),
  OutputS3KeyPrefix: v.optional(
    v.intersect([
      OutputS3KeyPrefixSchema,
      v.pipe(v.any(), v.description('The Amazon S3 key prefix for the output speech file.')),
    ]),
  ),
  SampleRate: v.optional(
    v.intersect([
      SampleRateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        ),
      ),
    ]),
  ),
  SnsTopicArn: v.optional(
    v.intersect([
      SnsTopicArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
        ),
      ),
    ]),
  ),
  SpeechMarkTypes: v.optional(
    v.intersect([
      SpeechMarkTypeListSchema,
      v.pipe(v.any(), v.description('The type of speech marks returned for the input text.')),
    ]),
  ),
  Text: v.intersect([
    TextSchema,
    v.pipe(
      v.any(),
      v.description(
        'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
      ),
    ),
  ]),
  TextType: v.optional(
    v.intersect([
      TextTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
        ),
      ),
    ]),
  ),
  VoiceId: v.intersect([
    VoiceIdSchema,
    v.pipe(v.any(), v.description('Voice ID to use for the synthesis. ')),
  ]),
})

export type StartSpeechSynthesisTaskInput = v.InferOutput<
  typeof StartSpeechSynthesisTaskInputSchema
>

export const SynthesizeSpeechInputSchema = v.object({
  Engine: v.optional(
    v.intersect([
      EngineSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
        ),
      ),
    ]),
  ),
  LanguageCode: v.optional(
    v.intersect([
      LanguageCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        ),
      ),
    ]),
  ),
  LexiconNames: v.optional(
    v.intersect([
      LexiconNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
        ),
      ),
    ]),
  ),
  OutputFormat: v.intersect([
    OutputFormatSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
      ),
    ),
  ]),
  SampleRate: v.optional(
    v.intersect([
      SampleRateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        ),
      ),
    ]),
  ),
  SpeechMarkTypes: v.optional(
    v.intersect([
      SpeechMarkTypeListSchema,
      v.pipe(v.any(), v.description('The type of speech marks returned for the input text.')),
    ]),
  ),
  Text: v.intersect([
    TextSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
      ),
    ),
  ]),
  TextType: v.optional(
    v.intersect([
      TextTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
        ),
      ),
    ]),
  ),
  VoiceId: v.intersect([
    VoiceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
      ),
    ),
  ]),
})

export type SynthesizeSpeechInput = v.InferOutput<typeof SynthesizeSpeechInputSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1LexiconsLexiconNameHandler = defineHandler({
  param: v.object({ LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetLexiconOutputSchema,
})

export const putV1LexiconsLexiconNameHandler = defineHandler({
  param: v.object({ LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Content: v.pipe(v.string(), v.description('Content of the PLS lexicon as string data.')),
  }),
  response: PutLexiconOutputSchema,
})

export const deleteV1LexiconsLexiconNameHandler = defineHandler({
  param: v.object({ LexiconName: v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteLexiconOutputSchema,
})

export const getV1VoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      Engine: v.picklist(['standard', 'neural']),
      LanguageCode: v.picklist([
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
      ]),
      IncludeAdditionalLanguageCodes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      NextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeVoicesOutputSchema,
})

export const getV1SynthesisTasksTaskIdHandler = defineHandler({
  param: v.object({ TaskId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,100}$/)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: GetSpeechSynthesisTaskOutputSchema,
})

export const getV1LexiconsHandler = defineHandler({
  query: v.partial(
    v.object({ NextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListLexiconsOutputSchema,
})

export const getV1SynthesisTasksHandler = defineHandler({
  query: v.partial(
    v.object({
      MaxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      NextToken: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
      Status: v.picklist(['scheduled', 'inProgress', 'completed', 'failed']),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSpeechSynthesisTasksOutputSchema,
})

export const postV1SynthesisTasksHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Engine: v.optional(
      v.pipe(
        v.picklist(['standard', 'neural']),
        v.description(
          'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
        ),
      ),
    ),
    LanguageCode: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        ),
      ),
    ),
    LexiconNames: v.optional(
      v.pipe(
        v.pipe(v.array(LexiconNameSchema), v.maxLength(5)),
        v.description(
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
        ),
      ),
    ),
    OutputFormat: v.pipe(
      v.picklist(['json', 'mp3', 'ogg_vorbis', 'pcm']),
      v.description(
        'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
      ),
    ),
    OutputS3BucketName: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)),
      v.description('Amazon S3 bucket name to which the output file will be saved.'),
    ),
    OutputS3KeyPrefix: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/)),
        v.description('The Amazon S3 key prefix for the output speech file.'),
      ),
    ),
    SampleRate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        ),
      ),
    ),
    SnsTopicArn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/,
          ),
        ),
        v.description(
          'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
        ),
      ),
    ),
    SpeechMarkTypes: v.optional(
      v.pipe(
        v.pipe(v.array(SpeechMarkTypeSchema), v.maxLength(4)),
        v.description('The type of speech marks returned for the input text.'),
      ),
    ),
    Text: v.pipe(
      v.string(),
      v.description(
        'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
      ),
    ),
    TextType: v.optional(
      v.pipe(
        v.picklist(['ssml', 'text']),
        v.description(
          'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
        ),
      ),
    ),
    VoiceId: v.pipe(
      v.picklist([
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
      ]),
      v.description('Voice ID to use for the synthesis. '),
    ),
  }),
  response: StartSpeechSynthesisTaskOutputSchema,
})

export const postV1SpeechHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Engine: v.optional(
      v.pipe(
        v.picklist(['standard', 'neural']),
        v.description(
          '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
        ),
      ),
    ),
    LanguageCode: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description(
          '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        ),
      ),
    ),
    LexiconNames: v.optional(
      v.pipe(
        v.pipe(v.array(LexiconNameSchema), v.maxLength(5)),
        v.description(
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
        ),
      ),
    ),
    OutputFormat: v.pipe(
      v.picklist(['json', 'mp3', 'ogg_vorbis', 'pcm']),
      v.description(
        '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
      ),
    ),
    SampleRate: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
        ),
      ),
    ),
    SpeechMarkTypes: v.optional(
      v.pipe(
        v.pipe(v.array(SpeechMarkTypeSchema), v.maxLength(4)),
        v.description('The type of speech marks returned for the input text.'),
      ),
    ),
    Text: v.pipe(
      v.string(),
      v.description(
        ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
      ),
    ),
    TextType: v.optional(
      v.pipe(
        v.picklist(['ssml', 'text']),
        v.description(
          ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
        ),
      ),
    ),
    VoiceId: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
      ),
    ),
  }),
  response: SynthesizeSpeechOutputSchema,
})
