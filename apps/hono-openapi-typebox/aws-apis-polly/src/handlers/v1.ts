import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeleteLexiconOutputSchema,
  LexiconNotFoundExceptionSchema,
  ServiceFailureExceptionSchema,
  DescribeVoicesOutputSchema,
  InvalidNextTokenExceptionSchema,
  GetLexiconOutputSchema,
  GetSpeechSynthesisTaskOutputSchema,
  InvalidTaskIdExceptionSchema,
  SynthesisTaskNotFoundExceptionSchema,
  ListLexiconsOutputSchema,
  ListSpeechSynthesisTasksOutputSchema,
  PutLexiconOutputSchema,
  InvalidLexiconExceptionSchema,
  UnsupportedPlsAlphabetExceptionSchema,
  UnsupportedPlsLanguageExceptionSchema,
  LexiconSizeExceededExceptionSchema,
  MaxLexemeLengthExceededExceptionSchema,
  MaxLexiconsNumberExceededExceptionSchema,
  StartSpeechSynthesisTaskOutputSchema,
  LexiconNameSchema,
  SpeechMarkTypeSchema,
  TextLengthExceededExceptionSchema,
  InvalidS3BucketExceptionSchema,
  InvalidS3KeyExceptionSchema,
  InvalidSampleRateExceptionSchema,
  InvalidSnsTopicArnExceptionSchema,
  InvalidSsmlExceptionSchema,
  EngineNotSupportedExceptionSchema,
  MarksNotSupportedForFormatExceptionSchema,
  SsmlMarksNotSupportedForTextTypeExceptionSchema,
  LanguageNotSupportedExceptionSchema,
  SynthesizeSpeechOutputSchema,
} from '../components'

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

export const v1Handler = new Hono()
  .get(
    '/v1/lexicons/:LexiconName',
    describeRoute({
      operationId: 'GetLexicon',
      description:
        'Returns the content of the specified pronunciation lexicon stored in an Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetLexiconOutputSchema)) },
          },
        },
        '480': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ LexiconName: Type.String({ pattern: '[0-9A-Za-z]{1,20}' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/lexicons/:LexiconName',
    describeRoute({
      operationId: 'PutLexicon',
      description:
        '<p>Stores a pronunciation lexicon in an Amazon Web Services Region. If a lexicon with the same name already exists in the region, it is overwritten by the new lexicon. Lexicon operations have eventual consistency, therefore, it might take some time before the lexicon is available to the SynthesizeSpeech operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PutLexiconOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidLexiconException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidLexiconExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnsupportedPlsAlphabetException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedPlsAlphabetExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedPlsLanguageException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedPlsLanguageExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LexiconSizeExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LexiconSizeExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'MaxLexemeLengthExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MaxLexemeLengthExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'MaxLexiconsNumberExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MaxLexiconsNumberExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ LexiconName: Type.String({ pattern: '[0-9A-Za-z]{1,20}' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Content: Type.String({ description: 'Content of the PLS lexicon as string data.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/lexicons/:LexiconName',
    describeRoute({
      operationId: 'DeleteLexicon',
      description:
        '<p>Deletes the specified pronunciation lexicon stored in an Amazon Web Services Region. A lexicon which has been deleted is not available for speech synthesis, nor is it possible to retrieve it using either the <code>GetLexicon</code> or <code>ListLexicon</code> APIs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeleteLexiconOutputSchema)) },
          },
        },
        '480': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ LexiconName: Type.String({ pattern: '[0-9A-Za-z]{1,20}' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    describeRoute({
      operationId: 'DescribeVoices',
      description:
        '<p>Returns the list of voices that are available for use when requesting speech synthesis. Each voice speaks a specified language, is either male or female, and is identified by an ID, which is the ASCII version of the voice name. </p> <p>When synthesizing speech ( <code>SynthesizeSpeech</code> ), you provide the voice ID for the voice you want from the list of voices returned by <code>DescribeVoices</code>.</p> <p>For example, you want your news reader application to read news in a specific language, but giving a user the option to choose the voice. Using the <code>DescribeVoices</code> operation you can provide the user with a list of available voices to select from.</p> <p> You can optionally specify a language code to filter the available voices. For example, if you specify <code>en-US</code>, the operation returns a list of all available US English voices. </p> <p>This operation requires permissions to perform the <code>polly:DescribeVoices</code> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeVoicesOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Engine: Type.Optional(Type.Union([Type.Literal('standard'), Type.Literal('neural')])),
          LanguageCode: Type.Optional(
            Type.Union([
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
            ]),
          ),
          IncludeAdditionalLanguageCodes: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          NextToken: Type.Optional(Type.String({ minLength: 0, maxLength: 4096 })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/synthesisTasks/:TaskId',
    describeRoute({
      operationId: 'GetSpeechSynthesisTask',
      description:
        'Retrieves a specific SpeechSynthesisTask object based on its TaskID. This object contains information about the given speech synthesis task, including the status of the task, and a link to the S3 bucket containing the output of the task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSpeechSynthesisTaskOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidTaskIdException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTaskIdExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'SynthesisTaskNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SynthesisTaskNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ TaskId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,100}$' }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/lexicons',
    describeRoute({
      operationId: 'ListLexicons',
      description:
        'Returns a list of pronunciation lexicons stored in an Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html">Managing Lexicons</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListLexiconsOutputSchema)) },
          },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ NextToken: Type.Optional(Type.String({ minLength: 0, maxLength: 4096 })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/synthesisTasks',
    describeRoute({
      operationId: 'ListSpeechSynthesisTasks',
      description:
        'Returns a list of SpeechSynthesisTask objects ordered by their creation date. This operation can filter the tasks by their status, for example, allowing users to list only tasks that are completed.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSpeechSynthesisTasksOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          MaxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          NextToken: Type.Optional(Type.String({ minLength: 0, maxLength: 4096 })),
          Status: Type.Optional(
            Type.Union([
              Type.Literal('scheduled'),
              Type.Literal('inProgress'),
              Type.Literal('completed'),
              Type.Literal('failed'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/synthesisTasks',
    describeRoute({
      operationId: 'StartSpeechSynthesisTask',
      description:
        'Allows the creation of an asynchronous synthesis task, by starting a new <code>SpeechSynthesisTask</code>. This operation requires all the standard information needed for speech synthesis, plus the name of an Amazon S3 bucket for the service to store the output of the synthesis task and two optional parameters (<code>OutputS3KeyPrefix</code> and <code>SnsTopicArn</code>). Once the synthesis task is created, this operation will return a <code>SpeechSynthesisTask</code> object, which will include an identifier of this task as well as the current status. The <code>SpeechSynthesisTask</code> object is available for 72 hours after starting the asynchronous synthesis task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartSpeechSynthesisTaskOutputSchema)),
            },
          },
        },
        '480': {
          description: 'TextLengthExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TextLengthExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidS3BucketException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidS3BucketExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidS3KeyException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidS3KeyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidSampleRateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSampleRateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSnsTopicArnException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSnsTopicArnExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidSsmlException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSsmlExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'EngineNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EngineNotSupportedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'MarksNotSupportedForFormatException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarksNotSupportedForFormatExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'SsmlMarksNotSupportedForTextTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SsmlMarksNotSupportedForTextTypeExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'LanguageNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LanguageNotSupportedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Engine: Type.Optional(
            Type.Union([Type.Literal('standard'), Type.Literal('neural')], {
              description:
                'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
            }),
          ),
          LanguageCode: Type.Optional(
            Type.Union(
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
              {
                description:
                  '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
              },
            ),
          ),
          LexiconNames: Type.Optional(
            Type.Array(LexiconNameSchema, {
              maxItems: 5,
              description:
                'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
            }),
          ),
          OutputFormat: Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('mp3'),
              Type.Literal('ogg_vorbis'),
              Type.Literal('pcm'),
            ],
            {
              description:
                'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
            },
          ),
          OutputS3BucketName: Type.String({
            pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
            description: 'Amazon S3 bucket name to which the output file will be saved.',
          }),
          OutputS3KeyPrefix: Type.Optional(
            Type.String({
              pattern: "^[0-9a-zA-Z\\/\\!\\-_\\.\\*\\'\\(\\):;\\$@=+\\,\\?&]{0,800}$",
              description: 'The Amazon S3 key prefix for the output speech file.',
            }),
          ),
          SampleRate: Type.Optional(
            Type.String({
              description:
                '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
            }),
          ),
          SnsTopicArn: Type.Optional(
            Type.String({
              pattern:
                '^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\\d{12}:[a-zA-Z0-9_-]{1,256}$',
              description:
                'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
            }),
          ),
          SpeechMarkTypes: Type.Optional(
            Type.Array(SpeechMarkTypeSchema, {
              maxItems: 4,
              description: 'The type of speech marks returned for the input text.',
            }),
          ),
          Text: Type.String({
            description:
              'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
          }),
          TextType: Type.Optional(
            Type.Union([Type.Literal('ssml'), Type.Literal('text')], {
              description:
                'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
            }),
          ),
          VoiceId: Type.Union(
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
            { description: 'Voice ID to use for the synthesis. ' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech',
    describeRoute({
      operationId: 'SynthesizeSpeech',
      description:
        'Synthesizes UTF-8 input, plain text or SSML, to a stream of bytes. SSML input must be valid, well-formed SSML. Some alphabets might not be available with all the voices (for example, Cyrillic might not be read at all by English voices) unless phoneme mapping is used. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/how-text-to-speech-works.html">How it Works</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SynthesizeSpeechOutputSchema)),
            },
          },
        },
        '480': {
          description: 'TextLengthExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TextLengthExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidSampleRateException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSampleRateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidSsmlException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSsmlExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'MarksNotSupportedForFormatException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MarksNotSupportedForFormatExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'SsmlMarksNotSupportedForTextTypeException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SsmlMarksNotSupportedForTextTypeExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'LanguageNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LanguageNotSupportedExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'EngineNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EngineNotSupportedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Engine: Type.Optional(
            Type.Union([Type.Literal('standard'), Type.Literal('neural')], {
              description:
                '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
            }),
          ),
          LanguageCode: Type.Optional(
            Type.Union(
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
              {
                description:
                  '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
              },
            ),
          ),
          LexiconNames: Type.Optional(
            Type.Array(LexiconNameSchema, {
              maxItems: 5,
              description:
                'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
            }),
          ),
          OutputFormat: Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('mp3'),
              Type.Literal('ogg_vorbis'),
              Type.Literal('pcm'),
            ],
            {
              description:
                '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
            },
          ),
          SampleRate: Type.Optional(
            Type.String({
              description:
                '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
            }),
          ),
          SpeechMarkTypes: Type.Optional(
            Type.Array(SpeechMarkTypeSchema, {
              maxItems: 4,
              description: 'The type of speech marks returned for the input text.',
            }),
          ),
          Text: Type.String({
            description:
              ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
          }),
          TextType: Type.Optional(
            Type.Union([Type.Literal('ssml'), Type.Literal('text')], {
              description:
                ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
            }),
          ),
          VoiceId: Type.Union(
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
            {
              description:
                ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
