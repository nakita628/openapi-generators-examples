import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeleteLexiconOutputSchema = type({})

export type DeleteLexiconOutput = typeof DeleteLexiconOutputSchema.infer

export const LexiconNotFoundExceptionSchema = type('unknown')

export type LexiconNotFoundException = typeof LexiconNotFoundExceptionSchema.infer

export const ServiceFailureExceptionSchema = type('unknown')

export type ServiceFailureException = typeof ServiceFailureExceptionSchema.infer

export const GenderSchema = type("'Female' | 'Male'")

export type Gender = typeof GenderSchema.infer

export const VoiceIdSchema = type.enumerated(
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
)

export type VoiceId = typeof VoiceIdSchema.infer

export const LanguageCodeSchema = type.enumerated(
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
)

export type LanguageCode = typeof LanguageCodeSchema.infer

export const LanguageNameSchema = type('string')

export type LanguageName = typeof LanguageNameSchema.infer

export const VoiceNameSchema = type('string')

export type VoiceName = typeof VoiceNameSchema.infer

export const LanguageCodeListSchema = type(LanguageCodeSchema).array()

export type LanguageCodeList = typeof LanguageCodeListSchema.infer

export const EngineSchema = type("'standard' | 'neural'")

export type Engine = typeof EngineSchema.infer

export const EngineListSchema = type(EngineSchema).array()

export type EngineList = typeof EngineListSchema.infer

export const VoiceSchema = type({
  'Gender?': type(GenderSchema).and(type('unknown').describe('Gender of the voice.')),
  'Id?': type(VoiceIdSchema).and(
    type('unknown').describe(
      'Amazon Polly assigned voice ID. This is the ID that you specify when calling the <code>SynthesizeSpeech</code> operation.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe('Language code of the voice.'),
  ),
  'LanguageName?': type(LanguageNameSchema).and(
    type('unknown').describe('Human readable name of the language in English.'),
  ),
  'Name?': type(VoiceNameSchema).and(
    type('unknown').describe(
      'Name of the voice (for example, Salli, Kendra, etc.). This provides a human readable voice name that you might display in your application.',
    ),
  ),
  'AdditionalLanguageCodes?': type(LanguageCodeListSchema).and(
    type('unknown').describe(
      '<p>Additional codes for languages available for the specified voice in addition to its default language. </p> <p>For example, the default language for Aditi is Indian English (en-IN) because it was first used for that language. Since Aditi is bilingual and fluent in both Indian English and Hindi, this parameter would show the code <code>hi-IN</code>.</p>',
    ),
  ),
  'SupportedEngines?': type(EngineListSchema).and(
    type('unknown').describe(
      'Specifies which engines (<code>standard</code> or <code>neural</code>) that are supported by a given voice.',
    ),
  ),
}).describe('Description of the voice.')

export type Voice = typeof VoiceSchema.infer

export const VoiceListSchema = type(VoiceSchema).array()

export type VoiceList = typeof VoiceListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeVoicesOutputSchema = type({
  'Voices?': type(VoiceListSchema).and(
    type('unknown').describe('A list of voices with their properties.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use in the next request to continue the listing of voices. <code>NextToken</code> is returned only if the response is truncated.',
    ),
  ),
})

export type DescribeVoicesOutput = typeof DescribeVoicesOutputSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const LexiconContentSchema = type('string')

export type LexiconContent = typeof LexiconContentSchema.infer

export const LexiconNameSchema = type('string').and(/[0-9A-Za-z]{1,20}/)

export type LexiconName = typeof LexiconNameSchema.infer

export const LexiconSchema = type({
  'Content?': type(LexiconContentSchema).and(
    type('unknown').describe(
      'Lexicon content in string format. The content of a lexicon must be in PLS format.',
    ),
  ),
  'Name?': type(LexiconNameSchema).and(type('unknown').describe('Name of the lexicon.')),
}).describe(
  'Provides lexicon name and lexicon content in string format. For more information, see <a href="https://www.w3.org/TR/pronunciation-lexicon/">Pronunciation Lexicon Specification (PLS) Version 1.0</a>.',
)

export type Lexicon = typeof LexiconSchema.infer

export const AlphabetSchema = type('string')

export type Alphabet = typeof AlphabetSchema.infer

export const LastModifiedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastModified = typeof LastModifiedSchema.infer

export const LexiconArnSchema = type('string')

export type LexiconArn = typeof LexiconArnSchema.infer

export const LexemesCountSchema = type('number.integer')

export type LexemesCount = typeof LexemesCountSchema.infer

export const SizeSchema = type('number.integer')

export type Size = typeof SizeSchema.infer

export const LexiconAttributesSchema = type({
  'Alphabet?': type(AlphabetSchema).and(
    type('unknown').describe(
      'Phonetic alphabet used in the lexicon. Valid values are <code>ipa</code> and <code>x-sampa</code>.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      'Language code that the lexicon applies to. A lexicon with a language code such as "en" would be applied to all English languages (en-GB, en-US, en-AUS, en-WLS, and so on.',
    ),
  ),
  'LastModified?': type(LastModifiedSchema).and(
    type('unknown').describe('Date lexicon was last modified (a timestamp value).'),
  ),
  'LexiconArn?': type(LexiconArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the lexicon.'),
  ),
  'LexemesCount?': type(LexemesCountSchema).and(
    type('unknown').describe('Number of lexemes in the lexicon.'),
  ),
  'Size?': type(SizeSchema).and(
    type('unknown').describe('Total size of the lexicon, in characters.'),
  ),
}).describe(
  'Contains metadata describing the lexicon such as the number of lexemes, language code, and so on. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
)

export type LexiconAttributes = typeof LexiconAttributesSchema.infer

export const GetLexiconOutputSchema = type({
  'Lexicon?': type(LexiconSchema).and(
    type('unknown').describe(
      'Lexicon object that provides name and the string content of the lexicon. ',
    ),
  ),
  'LexiconAttributes?': type(LexiconAttributesSchema).and(
    type('unknown').describe(
      'Metadata of the lexicon, including phonetic alphabetic used, language code, lexicon ARN, number of lexemes defined in the lexicon, and size of lexicon in bytes.',
    ),
  ),
})

export type GetLexiconOutput = typeof GetLexiconOutputSchema.infer

export const TaskIdSchema = type('string').and(/^[a-zA-Z0-9_-]{1,100}$/)

export type TaskId = typeof TaskIdSchema.infer

export const TaskStatusSchema = type("'scheduled' | 'inProgress' | 'completed' | 'failed'")

export type TaskStatus = typeof TaskStatusSchema.infer

export const TaskStatusReasonSchema = type('string')

export type TaskStatusReason = typeof TaskStatusReasonSchema.infer

export const OutputUriSchema = type('string')

export type OutputUri = typeof OutputUriSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const RequestCharactersSchema = type('number.integer')

export type RequestCharacters = typeof RequestCharactersSchema.infer

export const SnsTopicArnSchema = type('string').and(
  /^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/,
)

export type SnsTopicArn = typeof SnsTopicArnSchema.infer

export const LexiconNameListSchema = type(type(LexiconNameSchema).array()).and(
  type('unknown[] <= 5'),
)

export type LexiconNameList = typeof LexiconNameListSchema.infer

export const OutputFormatSchema = type("'json' | 'mp3' | 'ogg_vorbis' | 'pcm'")

export type OutputFormat = typeof OutputFormatSchema.infer

export const SampleRateSchema = type('string')

export type SampleRate = typeof SampleRateSchema.infer

export const SpeechMarkTypeSchema = type("'sentence' | 'ssml' | 'viseme' | 'word'")

export type SpeechMarkType = typeof SpeechMarkTypeSchema.infer

export const SpeechMarkTypeListSchema = type(type(SpeechMarkTypeSchema).array()).and(
  type('unknown[] <= 4'),
)

export type SpeechMarkTypeList = typeof SpeechMarkTypeListSchema.infer

export const TextTypeSchema = type("'ssml' | 'text'")

export type TextType = typeof TextTypeSchema.infer

export const SynthesisTaskSchema = type({
  'Engine?': type(EngineSchema).and(
    type('unknown').describe(
      'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
    ),
  ),
  'TaskId?': type(TaskIdSchema).and(
    type('unknown').describe('The Amazon Polly generated identifier for a speech synthesis task.'),
  ),
  'TaskStatus?': type(TaskStatusSchema).and(
    type('unknown').describe('Current status of the individual speech synthesis task.'),
  ),
  'TaskStatusReason?': type(TaskStatusReasonSchema).and(
    type('unknown').describe(
      'Reason for the current status of a specific speech synthesis task, including errors if the task has failed.',
    ),
  ),
  'OutputUri?': type(OutputUriSchema).and(
    type('unknown').describe('Pathway for the output speech file.'),
  ),
  'CreationTime?': type(DateTimeSchema).and(
    type('unknown').describe('Timestamp for the time the synthesis task was started.'),
  ),
  'RequestCharacters?': type(RequestCharactersSchema).and(
    type('unknown').describe('Number of billable characters synthesized.'),
  ),
  'SnsTopicArn?': type(SnsTopicArnSchema).and(
    type('unknown').describe(
      'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
    ),
  ),
  'LexiconNames?': type(LexiconNameListSchema).and(
    type('unknown').describe(
      'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
    ),
  ),
  'OutputFormat?': type(OutputFormatSchema).and(
    type('unknown').describe(
      'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
    ),
  ),
  'SampleRate?': type(SampleRateSchema).and(
    type('unknown').describe(
      '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
    ),
  ),
  'SpeechMarkTypes?': type(SpeechMarkTypeListSchema).and(
    type('unknown').describe('The type of speech marks returned for the input text.'),
  ),
  'TextType?': type(TextTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
    ),
  ),
  'VoiceId?': type(VoiceIdSchema).and(
    type('unknown').describe('Voice ID to use for the synthesis. '),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      '<p>Optional language code for a synthesis task. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
    ),
  ),
}).describe('SynthesisTask object that provides information about a speech synthesis task.')

export type SynthesisTask = typeof SynthesisTaskSchema.infer

export const GetSpeechSynthesisTaskOutputSchema = type({
  'SynthesisTask?': type(SynthesisTaskSchema).and(
    type('unknown').describe(
      'SynthesisTask object that provides information from the requested task, including output format, creation time, task status, and so on.',
    ),
  ),
})

export type GetSpeechSynthesisTaskOutput = typeof GetSpeechSynthesisTaskOutputSchema.infer

export const InvalidTaskIdExceptionSchema = type('unknown')

export type InvalidTaskIdException = typeof InvalidTaskIdExceptionSchema.infer

export const SynthesisTaskNotFoundExceptionSchema = type('unknown')

export type SynthesisTaskNotFoundException = typeof SynthesisTaskNotFoundExceptionSchema.infer

export const LexiconDescriptionSchema = type({
  'Name?': type(LexiconNameSchema).and(type('unknown').describe('Name of the lexicon.')),
  'Attributes?': type(LexiconAttributesSchema).and(
    type('unknown').describe('Provides lexicon metadata.'),
  ),
}).describe('Describes the content of the lexicon.')

export type LexiconDescription = typeof LexiconDescriptionSchema.infer

export const LexiconDescriptionListSchema = type(LexiconDescriptionSchema).array()

export type LexiconDescriptionList = typeof LexiconDescriptionListSchema.infer

export const ListLexiconsOutputSchema = type({
  'Lexicons?': type(LexiconDescriptionListSchema).and(
    type('unknown').describe('A list of lexicon names and attributes.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use in the next request to continue the listing of lexicons. <code>NextToken</code> is returned only if the response is truncated.',
    ),
  ),
})

export type ListLexiconsOutput = typeof ListLexiconsOutputSchema.infer

export const SynthesisTasksSchema = type(SynthesisTaskSchema).array()

export type SynthesisTasks = typeof SynthesisTasksSchema.infer

export const ListSpeechSynthesisTasksOutputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque pagination token returned from the previous List operation in this request. If present, this indicates where to continue the listing.',
    ),
  ),
  'SynthesisTasks?': type(SynthesisTasksSchema).and(
    type('unknown').describe(
      'List of SynthesisTask objects that provides information from the specified task in the list request, including output format, creation time, task status, and so on.',
    ),
  ),
})

export type ListSpeechSynthesisTasksOutput = typeof ListSpeechSynthesisTasksOutputSchema.infer

export const PutLexiconOutputSchema = type({})

export type PutLexiconOutput = typeof PutLexiconOutputSchema.infer

export const InvalidLexiconExceptionSchema = type('unknown')

export type InvalidLexiconException = typeof InvalidLexiconExceptionSchema.infer

export const UnsupportedPlsAlphabetExceptionSchema = type('unknown')

export type UnsupportedPlsAlphabetException = typeof UnsupportedPlsAlphabetExceptionSchema.infer

export const UnsupportedPlsLanguageExceptionSchema = type('unknown')

export type UnsupportedPlsLanguageException = typeof UnsupportedPlsLanguageExceptionSchema.infer

export const LexiconSizeExceededExceptionSchema = type('unknown')

export type LexiconSizeExceededException = typeof LexiconSizeExceededExceptionSchema.infer

export const MaxLexemeLengthExceededExceptionSchema = type('unknown')

export type MaxLexemeLengthExceededException = typeof MaxLexemeLengthExceededExceptionSchema.infer

export const MaxLexiconsNumberExceededExceptionSchema = type('unknown')

export type MaxLexiconsNumberExceededException =
  typeof MaxLexiconsNumberExceededExceptionSchema.infer

export const StartSpeechSynthesisTaskOutputSchema = type({
  'SynthesisTask?': type(SynthesisTaskSchema).and(
    type('unknown').describe(
      'SynthesisTask object that provides information and attributes about a newly submitted speech synthesis task.',
    ),
  ),
})

export type StartSpeechSynthesisTaskOutput = typeof StartSpeechSynthesisTaskOutputSchema.infer

export const TextLengthExceededExceptionSchema = type('unknown')

export type TextLengthExceededException = typeof TextLengthExceededExceptionSchema.infer

export const InvalidS3BucketExceptionSchema = type('unknown')

export type InvalidS3BucketException = typeof InvalidS3BucketExceptionSchema.infer

export const InvalidS3KeyExceptionSchema = type('unknown')

export type InvalidS3KeyException = typeof InvalidS3KeyExceptionSchema.infer

export const InvalidSampleRateExceptionSchema = type('unknown')

export type InvalidSampleRateException = typeof InvalidSampleRateExceptionSchema.infer

export const InvalidSnsTopicArnExceptionSchema = type('unknown')

export type InvalidSnsTopicArnException = typeof InvalidSnsTopicArnExceptionSchema.infer

export const InvalidSsmlExceptionSchema = type('unknown')

export type InvalidSsmlException = typeof InvalidSsmlExceptionSchema.infer

export const EngineNotSupportedExceptionSchema = type('unknown')

export type EngineNotSupportedException = typeof EngineNotSupportedExceptionSchema.infer

export const MarksNotSupportedForFormatExceptionSchema = type('unknown')

export type MarksNotSupportedForFormatException =
  typeof MarksNotSupportedForFormatExceptionSchema.infer

export const SsmlMarksNotSupportedForTextTypeExceptionSchema = type('unknown')

export type SsmlMarksNotSupportedForTextTypeException =
  typeof SsmlMarksNotSupportedForTextTypeExceptionSchema.infer

export const LanguageNotSupportedExceptionSchema = type('unknown')

export type LanguageNotSupportedException = typeof LanguageNotSupportedExceptionSchema.infer

export const AudioStreamSchema = type('string')

export type AudioStream = typeof AudioStreamSchema.infer

export const SynthesizeSpeechOutputSchema = type({
  'AudioStream?': type(AudioStreamSchema).and(
    type('unknown').describe(' Stream containing the synthesized speech. '),
  ),
})

export type SynthesizeSpeechOutput = typeof SynthesizeSpeechOutputSchema.infer

export const ContentTypeSchema = type('string')

export type ContentType = typeof ContentTypeSchema.infer

export const DeleteLexiconInputSchema = type({})

export type DeleteLexiconInput = typeof DeleteLexiconInputSchema.infer

export const IncludeAdditionalLanguageCodesSchema = type('boolean')

export type IncludeAdditionalLanguageCodes = typeof IncludeAdditionalLanguageCodesSchema.infer

export const DescribeVoicesInputSchema = type({})

export type DescribeVoicesInput = typeof DescribeVoicesInputSchema.infer

export const GetLexiconInputSchema = type({})

export type GetLexiconInput = typeof GetLexiconInputSchema.infer

export const GetSpeechSynthesisTaskInputSchema = type({})

export type GetSpeechSynthesisTaskInput = typeof GetSpeechSynthesisTaskInputSchema.infer

export const ListLexiconsInputSchema = type({})

export type ListLexiconsInput = typeof ListLexiconsInputSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListSpeechSynthesisTasksInputSchema = type({})

export type ListSpeechSynthesisTasksInput = typeof ListSpeechSynthesisTasksInputSchema.infer

export const OutputS3BucketNameSchema = type('string').and(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)

export type OutputS3BucketName = typeof OutputS3BucketNameSchema.infer

export const OutputS3KeyPrefixSchema = type('string').and(
  /^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/,
)

export type OutputS3KeyPrefix = typeof OutputS3KeyPrefixSchema.infer

export const PutLexiconInputSchema = type({
  Content: type(LexiconContentSchema).and(
    type('unknown').describe('Content of the PLS lexicon as string data.'),
  ),
})

export type PutLexiconInput = typeof PutLexiconInputSchema.infer

export const TextSchema = type('string')

export type Text = typeof TextSchema.infer

export const StartSpeechSynthesisTaskInputSchema = type({
  'Engine?': type(EngineSchema).and(
    type('unknown').describe(
      'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
    ),
  ),
  'LexiconNames?': type(LexiconNameListSchema).and(
    type('unknown').describe(
      'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
    ),
  ),
  OutputFormat: type(OutputFormatSchema).and(
    type('unknown').describe(
      'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
    ),
  ),
  OutputS3BucketName: type(OutputS3BucketNameSchema).and(
    type('unknown').describe('Amazon S3 bucket name to which the output file will be saved.'),
  ),
  'OutputS3KeyPrefix?': type(OutputS3KeyPrefixSchema).and(
    type('unknown').describe('The Amazon S3 key prefix for the output speech file.'),
  ),
  'SampleRate?': type(SampleRateSchema).and(
    type('unknown').describe(
      '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
    ),
  ),
  'SnsTopicArn?': type(SnsTopicArnSchema).and(
    type('unknown').describe(
      'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
    ),
  ),
  'SpeechMarkTypes?': type(SpeechMarkTypeListSchema).and(
    type('unknown').describe('The type of speech marks returned for the input text.'),
  ),
  Text: type(TextSchema).and(
    type('unknown').describe(
      'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
    ),
  ),
  'TextType?': type(TextTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
    ),
  ),
  VoiceId: type(VoiceIdSchema).and(type('unknown').describe('Voice ID to use for the synthesis. ')),
})

export type StartSpeechSynthesisTaskInput = typeof StartSpeechSynthesisTaskInputSchema.infer

export const SynthesizeSpeechInputSchema = type({
  'Engine?': type(EngineSchema).and(
    type('unknown').describe(
      '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
    ),
  ),
  'LanguageCode?': type(LanguageCodeSchema).and(
    type('unknown').describe(
      '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
    ),
  ),
  'LexiconNames?': type(LexiconNameListSchema).and(
    type('unknown').describe(
      'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
    ),
  ),
  OutputFormat: type(OutputFormatSchema).and(
    type('unknown').describe(
      '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
    ),
  ),
  'SampleRate?': type(SampleRateSchema).and(
    type('unknown').describe(
      '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
    ),
  ),
  'SpeechMarkTypes?': type(SpeechMarkTypeListSchema).and(
    type('unknown').describe('The type of speech marks returned for the input text.'),
  ),
  Text: type(TextSchema).and(
    type('unknown').describe(
      ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
    ),
  ),
  'TextType?': type(TextTypeSchema).and(
    type('unknown').describe(
      ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
    ),
  ),
  VoiceId: type(VoiceIdSchema).and(
    type('unknown').describe(
      ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
    ),
  ),
})

export type SynthesizeSpeechInput = typeof SynthesizeSpeechInputSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getV1LexiconsLexiconNameHandler = defineHandler({
  param: {
    '~standard': type({ LexiconName: type('string').and(/[0-9A-Za-z]{1,20}/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetLexiconOutputSchema['~standard'] },
})

export const putV1LexiconsLexiconNameHandler = defineHandler({
  param: {
    '~standard': type({ LexiconName: type('string').and(/[0-9A-Za-z]{1,20}/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Content: type('string').describe('Content of the PLS lexicon as string data.'),
    })['~standard'],
  },
  response: { '~standard': PutLexiconOutputSchema['~standard'] },
})

export const deleteV1LexiconsLexiconNameHandler = defineHandler({
  param: {
    '~standard': type({ LexiconName: type('string').and(/[0-9A-Za-z]{1,20}/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DeleteLexiconOutputSchema['~standard'] },
})

export const getV1VoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'Engine?': "'standard' | 'neural'",
      'LanguageCode?': type.enumerated(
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
      ),
      'IncludeAdditionalLanguageCodes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeVoicesOutputSchema['~standard'] },
})

export const getV1SynthesisTasksTaskIdHandler = defineHandler({
  param: {
    '~standard': type({ TaskId: type('string').and(/^[a-zA-Z0-9_-]{1,100}$/) })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetSpeechSynthesisTaskOutputSchema['~standard'] },
})

export const getV1LexiconsHandler = defineHandler({
  query: {
    '~standard': type({
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListLexiconsOutputSchema['~standard'] },
})

export const getV1SynthesisTasksHandler = defineHandler({
  query: {
    '~standard': type({
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'NextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'Status?': "'scheduled' | 'inProgress' | 'completed' | 'failed'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListSpeechSynthesisTasksOutputSchema['~standard'] },
})

export const postV1SynthesisTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Engine?': type("'standard' | 'neural'").describe(
        'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
      ),
      'LanguageCode?': type
        .enumerated(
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
        )
        .describe(
          '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        ),
      'LexiconNames?': type(type(LexiconNameSchema).array())
        .and(type('unknown[] <= 5'))
        .describe(
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
        ),
      OutputFormat: type("'json' | 'mp3' | 'ogg_vorbis' | 'pcm'").describe(
        'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
      ),
      OutputS3BucketName: type('string')
        .and(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
        .describe('Amazon S3 bucket name to which the output file will be saved.'),
      'OutputS3KeyPrefix?': type('string')
        .and(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/)
        .describe('The Amazon S3 key prefix for the output speech file.'),
      'SampleRate?': type('string').describe(
        '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
      ),
      'SnsTopicArn?': type('string')
        .and(/^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/)
        .describe(
          'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
        ),
      'SpeechMarkTypes?': type(type(SpeechMarkTypeSchema).array())
        .and(type('unknown[] <= 4'))
        .describe('The type of speech marks returned for the input text.'),
      Text: type('string').describe(
        'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
      ),
      'TextType?': type("'ssml' | 'text'").describe(
        'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
      ),
      VoiceId: type
        .enumerated(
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
        )
        .describe('Voice ID to use for the synthesis. '),
    })['~standard'],
  },
  response: { '~standard': StartSpeechSynthesisTaskOutputSchema['~standard'] },
})

export const postV1SpeechHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Engine?': type("'standard' | 'neural'").describe(
        '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
      ),
      'LanguageCode?': type
        .enumerated(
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
        )
        .describe(
          '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
        ),
      'LexiconNames?': type(type(LexiconNameSchema).array())
        .and(type('unknown[] <= 5'))
        .describe(
          'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
        ),
      OutputFormat: type("'json' | 'mp3' | 'ogg_vorbis' | 'pcm'").describe(
        '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
      ),
      'SampleRate?': type('string').describe(
        '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
      ),
      'SpeechMarkTypes?': type(type(SpeechMarkTypeSchema).array())
        .and(type('unknown[] <= 4'))
        .describe('The type of speech marks returned for the input text.'),
      Text: type('string').describe(
        ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
      ),
      'TextType?': type("'ssml' | 'text'").describe(
        ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
      ),
      VoiceId: type
        .enumerated(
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
        )
        .describe(
          ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
        ),
    })['~standard'],
  },
  response: { '~standard': SynthesizeSpeechOutputSchema['~standard'] },
})
