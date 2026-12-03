import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DeleteLexiconOutputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'DeleteLexiconOutput' }),
)

export type DeleteLexiconOutput = v.InferOutput<typeof DeleteLexiconOutputSchema>

export const LexiconNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LexiconNotFoundException' }),
)

export type LexiconNotFoundException = v.InferOutput<typeof LexiconNotFoundExceptionSchema>

export const ServiceFailureExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceFailureException' }),
)

export type ServiceFailureException = v.InferOutput<typeof ServiceFailureExceptionSchema>

export const GenderSchema = v.pipe(v.picklist(['Female', 'Male']), v.metadata({ ref: 'Gender' }))

export type Gender = v.InferOutput<typeof GenderSchema>

export const VoiceIdSchema = v.pipe(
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
  v.metadata({ ref: 'VoiceId' }),
)

export type VoiceId = v.InferOutput<typeof VoiceIdSchema>

export const LanguageCodeSchema = v.pipe(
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
  v.metadata({ ref: 'LanguageCode' }),
)

export type LanguageCode = v.InferOutput<typeof LanguageCodeSchema>

export const LanguageNameSchema = v.pipe(v.string(), v.metadata({ ref: 'LanguageName' }))

export type LanguageName = v.InferOutput<typeof LanguageNameSchema>

export const VoiceNameSchema = v.pipe(v.string(), v.metadata({ ref: 'VoiceName' }))

export type VoiceName = v.InferOutput<typeof VoiceNameSchema>

export const LanguageCodeListSchema = v.pipe(
  v.array(LanguageCodeSchema),
  v.metadata({ ref: 'LanguageCodeList' }),
)

export type LanguageCodeList = v.InferOutput<typeof LanguageCodeListSchema>

export const EngineSchema = v.pipe(
  v.picklist(['standard', 'neural']),
  v.metadata({ ref: 'Engine' }),
)

export type Engine = v.InferOutput<typeof EngineSchema>

export const EngineListSchema = v.pipe(v.array(EngineSchema), v.metadata({ ref: 'EngineList' }))

export type EngineList = v.InferOutput<typeof EngineListSchema>

export const VoiceSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Voice' }),
)

export type Voice = v.InferOutput<typeof VoiceSchema>

export const VoiceListSchema = v.pipe(v.array(VoiceSchema), v.metadata({ ref: 'VoiceList' }))

export type VoiceList = v.InferOutput<typeof VoiceListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeVoicesOutputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DescribeVoicesOutput' }),
)

export type DescribeVoicesOutput = v.InferOutput<typeof DescribeVoicesOutputSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const LexiconContentSchema = v.pipe(v.string(), v.metadata({ ref: 'LexiconContent' }))

export type LexiconContent = v.InferOutput<typeof LexiconContentSchema>

export const LexiconNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[0-9A-Za-z]{1,20}/)),
  v.metadata({ ref: 'LexiconName' }),
)

export type LexiconName = v.InferOutput<typeof LexiconNameSchema>

export const LexiconSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Lexicon' }),
)

export type Lexicon = v.InferOutput<typeof LexiconSchema>

export const AlphabetSchema = v.pipe(v.string(), v.metadata({ ref: 'Alphabet' }))

export type Alphabet = v.InferOutput<typeof AlphabetSchema>

export const LastModifiedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'LastModified' }),
)

export type LastModified = v.InferOutput<typeof LastModifiedSchema>

export const LexiconArnSchema = v.pipe(v.string(), v.metadata({ ref: 'LexiconArn' }))

export type LexiconArn = v.InferOutput<typeof LexiconArnSchema>

export const LexemesCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'LexemesCount' }),
)

export type LexemesCount = v.InferOutput<typeof LexemesCountSchema>

export const SizeSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'Size' }))

export type Size = v.InferOutput<typeof SizeSchema>

export const LexiconAttributesSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LexiconAttributes' }),
)

export type LexiconAttributes = v.InferOutput<typeof LexiconAttributesSchema>

export const GetLexiconOutputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'GetLexiconOutput' }),
)

export type GetLexiconOutput = v.InferOutput<typeof GetLexiconOutputSchema>

export const TaskIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,100}$/)),
  v.metadata({ ref: 'TaskId' }),
)

export type TaskId = v.InferOutput<typeof TaskIdSchema>

export const TaskStatusSchema = v.pipe(
  v.picklist(['scheduled', 'inProgress', 'completed', 'failed']),
  v.metadata({ ref: 'TaskStatus' }),
)

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const TaskStatusReasonSchema = v.pipe(v.string(), v.metadata({ ref: 'TaskStatusReason' }))

export type TaskStatusReason = v.InferOutput<typeof TaskStatusReasonSchema>

export const OutputUriSchema = v.pipe(v.string(), v.metadata({ ref: 'OutputUri' }))

export type OutputUri = v.InferOutput<typeof OutputUriSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const RequestCharactersSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'RequestCharacters' }),
)

export type RequestCharacters = v.InferOutput<typeof RequestCharactersSchema>

export const SnsTopicArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/),
  ),
  v.metadata({ ref: 'SnsTopicArn' }),
)

export type SnsTopicArn = v.InferOutput<typeof SnsTopicArnSchema>

export const LexiconNameListSchema = v.pipe(
  v.pipe(v.array(LexiconNameSchema), v.maxLength(5)),
  v.metadata({ ref: 'LexiconNameList' }),
)

export type LexiconNameList = v.InferOutput<typeof LexiconNameListSchema>

export const OutputFormatSchema = v.pipe(
  v.picklist(['json', 'mp3', 'ogg_vorbis', 'pcm']),
  v.metadata({ ref: 'OutputFormat' }),
)

export type OutputFormat = v.InferOutput<typeof OutputFormatSchema>

export const SampleRateSchema = v.pipe(v.string(), v.metadata({ ref: 'SampleRate' }))

export type SampleRate = v.InferOutput<typeof SampleRateSchema>

export const SpeechMarkTypeSchema = v.pipe(
  v.picklist(['sentence', 'ssml', 'viseme', 'word']),
  v.metadata({ ref: 'SpeechMarkType' }),
)

export type SpeechMarkType = v.InferOutput<typeof SpeechMarkTypeSchema>

export const SpeechMarkTypeListSchema = v.pipe(
  v.pipe(v.array(SpeechMarkTypeSchema), v.maxLength(4)),
  v.metadata({ ref: 'SpeechMarkTypeList' }),
)

export type SpeechMarkTypeList = v.InferOutput<typeof SpeechMarkTypeListSchema>

export const TextTypeSchema = v.pipe(v.picklist(['ssml', 'text']), v.metadata({ ref: 'TextType' }))

export type TextType = v.InferOutput<typeof TextTypeSchema>

export const SynthesisTaskSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SynthesisTask' }),
)

export type SynthesisTask = v.InferOutput<typeof SynthesisTaskSchema>

export const GetSpeechSynthesisTaskOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GetSpeechSynthesisTaskOutput' }),
)

export type GetSpeechSynthesisTaskOutput = v.InferOutput<typeof GetSpeechSynthesisTaskOutputSchema>

export const InvalidTaskIdExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidTaskIdException' }),
)

export type InvalidTaskIdException = v.InferOutput<typeof InvalidTaskIdExceptionSchema>

export const SynthesisTaskNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SynthesisTaskNotFoundException' }),
)

export type SynthesisTaskNotFoundException = v.InferOutput<
  typeof SynthesisTaskNotFoundExceptionSchema
>

export const LexiconDescriptionSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'LexiconDescription' }),
)

export type LexiconDescription = v.InferOutput<typeof LexiconDescriptionSchema>

export const LexiconDescriptionListSchema = v.pipe(
  v.array(LexiconDescriptionSchema),
  v.metadata({ ref: 'LexiconDescriptionList' }),
)

export type LexiconDescriptionList = v.InferOutput<typeof LexiconDescriptionListSchema>

export const ListLexiconsOutputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ListLexiconsOutput' }),
)

export type ListLexiconsOutput = v.InferOutput<typeof ListLexiconsOutputSchema>

export const SynthesisTasksSchema = v.pipe(
  v.array(SynthesisTaskSchema),
  v.metadata({ ref: 'SynthesisTasks' }),
)

export type SynthesisTasks = v.InferOutput<typeof SynthesisTasksSchema>

export const ListSpeechSynthesisTasksOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListSpeechSynthesisTasksOutput' }),
)

export type ListSpeechSynthesisTasksOutput = v.InferOutput<
  typeof ListSpeechSynthesisTasksOutputSchema
>

export const PutLexiconOutputSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.metadata({ examples: [{}] })),
  v.metadata({ ref: 'PutLexiconOutput' }),
)

export type PutLexiconOutput = v.InferOutput<typeof PutLexiconOutputSchema>

export const InvalidLexiconExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLexiconException' }),
)

export type InvalidLexiconException = v.InferOutput<typeof InvalidLexiconExceptionSchema>

export const UnsupportedPlsAlphabetExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedPlsAlphabetException' }),
)

export type UnsupportedPlsAlphabetException = v.InferOutput<
  typeof UnsupportedPlsAlphabetExceptionSchema
>

export const UnsupportedPlsLanguageExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedPlsLanguageException' }),
)

export type UnsupportedPlsLanguageException = v.InferOutput<
  typeof UnsupportedPlsLanguageExceptionSchema
>

export const LexiconSizeExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LexiconSizeExceededException' }),
)

export type LexiconSizeExceededException = v.InferOutput<typeof LexiconSizeExceededExceptionSchema>

export const MaxLexemeLengthExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxLexemeLengthExceededException' }),
)

export type MaxLexemeLengthExceededException = v.InferOutput<
  typeof MaxLexemeLengthExceededExceptionSchema
>

export const MaxLexiconsNumberExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MaxLexiconsNumberExceededException' }),
)

export type MaxLexiconsNumberExceededException = v.InferOutput<
  typeof MaxLexiconsNumberExceededExceptionSchema
>

export const StartSpeechSynthesisTaskOutputSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StartSpeechSynthesisTaskOutput' }),
)

export type StartSpeechSynthesisTaskOutput = v.InferOutput<
  typeof StartSpeechSynthesisTaskOutputSchema
>

export const TextLengthExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TextLengthExceededException' }),
)

export type TextLengthExceededException = v.InferOutput<typeof TextLengthExceededExceptionSchema>

export const InvalidS3BucketExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3BucketException' }),
)

export type InvalidS3BucketException = v.InferOutput<typeof InvalidS3BucketExceptionSchema>

export const InvalidS3KeyExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidS3KeyException' }),
)

export type InvalidS3KeyException = v.InferOutput<typeof InvalidS3KeyExceptionSchema>

export const InvalidSampleRateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSampleRateException' }),
)

export type InvalidSampleRateException = v.InferOutput<typeof InvalidSampleRateExceptionSchema>

export const InvalidSnsTopicArnExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSnsTopicArnException' }),
)

export type InvalidSnsTopicArnException = v.InferOutput<typeof InvalidSnsTopicArnExceptionSchema>

export const InvalidSsmlExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidSsmlException' }),
)

export type InvalidSsmlException = v.InferOutput<typeof InvalidSsmlExceptionSchema>

export const EngineNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EngineNotSupportedException' }),
)

export type EngineNotSupportedException = v.InferOutput<typeof EngineNotSupportedExceptionSchema>

export const MarksNotSupportedForFormatExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MarksNotSupportedForFormatException' }),
)

export type MarksNotSupportedForFormatException = v.InferOutput<
  typeof MarksNotSupportedForFormatExceptionSchema
>

export const SsmlMarksNotSupportedForTextTypeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'SsmlMarksNotSupportedForTextTypeException' }),
)

export type SsmlMarksNotSupportedForTextTypeException = v.InferOutput<
  typeof SsmlMarksNotSupportedForTextTypeExceptionSchema
>

export const LanguageNotSupportedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LanguageNotSupportedException' }),
)

export type LanguageNotSupportedException = v.InferOutput<
  typeof LanguageNotSupportedExceptionSchema
>

export const AudioStreamSchema = v.pipe(v.string(), v.metadata({ ref: 'AudioStream' }))

export type AudioStream = v.InferOutput<typeof AudioStreamSchema>

export const SynthesizeSpeechOutputSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SynthesizeSpeechOutput' }),
)

export type SynthesizeSpeechOutput = v.InferOutput<typeof SynthesizeSpeechOutputSchema>

export const ContentTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'ContentType' }))

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const DeleteLexiconInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteLexiconInput' }),
)

export type DeleteLexiconInput = v.InferOutput<typeof DeleteLexiconInputSchema>

export const IncludeAdditionalLanguageCodesSchema = v.pipe(
  v.boolean(),
  v.metadata({ ref: 'IncludeAdditionalLanguageCodes' }),
)

export type IncludeAdditionalLanguageCodes = v.InferOutput<
  typeof IncludeAdditionalLanguageCodesSchema
>

export const DescribeVoicesInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeVoicesInput' }),
)

export type DescribeVoicesInput = v.InferOutput<typeof DescribeVoicesInputSchema>

export const GetLexiconInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetLexiconInput' }),
)

export type GetLexiconInput = v.InferOutput<typeof GetLexiconInputSchema>

export const GetSpeechSynthesisTaskInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetSpeechSynthesisTaskInput' }),
)

export type GetSpeechSynthesisTaskInput = v.InferOutput<typeof GetSpeechSynthesisTaskInputSchema>

export const ListLexiconsInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListLexiconsInput' }),
)

export type ListLexiconsInput = v.InferOutput<typeof ListLexiconsInputSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListSpeechSynthesisTasksInputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListSpeechSynthesisTasksInput' }),
)

export type ListSpeechSynthesisTasksInput = v.InferOutput<
  typeof ListSpeechSynthesisTasksInputSchema
>

export const OutputS3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)),
  v.metadata({ ref: 'OutputS3BucketName' }),
)

export type OutputS3BucketName = v.InferOutput<typeof OutputS3BucketNameSchema>

export const OutputS3KeyPrefixSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/)),
  v.metadata({ ref: 'OutputS3KeyPrefix' }),
)

export type OutputS3KeyPrefix = v.InferOutput<typeof OutputS3KeyPrefixSchema>

export const PutLexiconInputSchema = v.pipe(
  v.object({
    Content: v.intersect([
      LexiconContentSchema,
      v.pipe(v.any(), v.description('Content of the PLS lexicon as string data.')),
    ]),
  }),
  v.metadata({ ref: 'PutLexiconInput' }),
)

export type PutLexiconInput = v.InferOutput<typeof PutLexiconInputSchema>

export const TextSchema = v.pipe(v.string(), v.metadata({ ref: 'Text' }))

export type Text = v.InferOutput<typeof TextSchema>

export const StartSpeechSynthesisTaskInputSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.any(),
        v.description('Amazon S3 bucket name to which the output file will be saved.'),
      ),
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
  }),
  v.metadata({ ref: 'StartSpeechSynthesisTaskInput' }),
)

export type StartSpeechSynthesisTaskInput = v.InferOutput<
  typeof StartSpeechSynthesisTaskInputSchema
>

export const SynthesizeSpeechInputSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'SynthesizeSpeechInput' }),
)

export type SynthesizeSpeechInput = v.InferOutput<typeof SynthesizeSpeechInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
