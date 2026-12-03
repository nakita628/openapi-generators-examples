import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetLexiconOutputSchema)),
            },
          },
        },
        '480': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LexiconName: Schema.String.check(Schema.isPattern(/[0-9A-Za-z]{1,20}/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PutLexiconOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidLexiconException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidLexiconExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'UnsupportedPlsAlphabetException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedPlsAlphabetExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'UnsupportedPlsLanguageException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedPlsLanguageExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LexiconSizeExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LexiconSizeExceededExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'MaxLexemeLengthExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MaxLexemeLengthExceededExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'MaxLexiconsNumberExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MaxLexiconsNumberExceededExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LexiconName: Schema.String.check(Schema.isPattern(/[0-9A-Za-z]{1,20}/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Content: Schema.String.annotate({
            description: 'Content of the PLS lexicon as string data.',
          }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeleteLexiconOutputSchema)),
            },
          },
        },
        '480': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LexiconName: Schema.String.check(Schema.isPattern(/[0-9A-Za-z]{1,20}/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(DescribeVoicesOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Engine: Schema.optionalKey(Schema.Literals(['standard', 'neural'])),
          LanguageCode: Schema.optionalKey(
            Schema.Literals([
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
          ),
          IncludeAdditionalLanguageCodes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(GetSpeechSynthesisTaskOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidTaskIdException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTaskIdExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'SynthesisTaskNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SynthesisTaskNotFoundExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TaskId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,100}$/)) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListLexiconsOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(ListSpeechSynthesisTasksOutputSchema)),
            },
          },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['scheduled', 'inProgress', 'completed', 'failed']),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(StartSpeechSynthesisTaskOutputSchema)),
            },
          },
        },
        '480': {
          description: 'TextLengthExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TextLengthExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidS3BucketException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3BucketExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidS3KeyException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidS3KeyExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidSampleRateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSampleRateExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidSnsTopicArnException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSnsTopicArnExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidSsmlException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSsmlExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'EngineNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EngineNotSupportedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'MarksNotSupportedForFormatException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MarksNotSupportedForFormatExceptionSchema),
              ),
            },
          },
        },
        '490': {
          description: 'SsmlMarksNotSupportedForTextTypeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SsmlMarksNotSupportedForTextTypeExceptionSchema),
              ),
            },
          },
        },
        '491': {
          description: 'LanguageNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LanguageNotSupportedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Engine: Schema.optionalKey(
            Schema.Literals(['standard', 'neural']).annotate({
              description:
                'Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. Using a voice that is not supported for the engine selected will result in an error.',
            }),
          ),
          LanguageCode: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                '<p>Optional language code for the Speech Synthesis request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
            }),
          ),
          LexiconNames: Schema.optionalKey(
            Schema.Array(LexiconNameSchema)
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. ',
              }),
          ),
          OutputFormat: Schema.Literals(['json', 'mp3', 'ogg_vorbis', 'pcm']).annotate({
            description:
              'The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. ',
          }),
          OutputS3BucketName: Schema.String.check(
            Schema.isPattern(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/),
          ).annotate({
            description: 'Amazon S3 bucket name to which the output file will be saved.',
          }),
          OutputS3KeyPrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9a-zA-Z\/\!\-_\.\*\'\(\):;\$@=+\,\?&]{0,800}$/),
            ).annotate({ description: 'The Amazon S3 key prefix for the output speech file.' }),
          ),
          SampleRate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
            }),
          ),
          SnsTopicArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^arn:aws(-(cn|iso(-b)?|us-gov))?:sns:[a-z0-9_-]{1,50}:\d{12}:[a-zA-Z0-9_-]{1,256}$/,
              ),
            ).annotate({
              description:
                'ARN for the SNS topic optionally used for providing status notification for a speech synthesis task.',
            }),
          ),
          SpeechMarkTypes: Schema.optionalKey(
            Schema.Array(SpeechMarkTypeSchema)
              .check(Schema.isMaxLength(4))
              .annotate({ description: 'The type of speech marks returned for the input text.' }),
          ),
          Text: Schema.String.annotate({
            description:
              'The input text to synthesize. If you specify ssml as the TextType, follow the SSML format for the input text. ',
          }),
          TextType: Schema.optionalKey(
            Schema.Literals(['ssml', 'text']).annotate({
              description:
                'Specifies whether the input text is plain text or SSML. The default value is plain text. ',
            }),
          ),
          VoiceId: Schema.Literals([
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
          ]).annotate({ description: 'Voice ID to use for the synthesis. ' }),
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
              schema: resolver(Schema.toStandardSchemaV1(SynthesizeSpeechOutputSchema)),
            },
          },
        },
        '480': {
          description: 'TextLengthExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TextLengthExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidSampleRateException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSampleRateExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidSsmlException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSsmlExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'LexiconNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LexiconNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ServiceFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'MarksNotSupportedForFormatException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MarksNotSupportedForFormatExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'SsmlMarksNotSupportedForTextTypeException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SsmlMarksNotSupportedForTextTypeExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'LanguageNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LanguageNotSupportedExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'EngineNotSupportedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EngineNotSupportedExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Engine: Schema.optionalKey(
            Schema.Literals(['standard', 'neural']).annotate({
              description:
                '<p>Specifies the engine (<code>standard</code> or <code>neural</code>) for Amazon Polly to use when processing input text for speech synthesis. For information on Amazon Polly voices and which voices are available in standard-only, NTTS-only, and both standard and NTTS formats, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Available Voices</a>.</p> <p> <b>NTTS-only voices</b> </p> <p>When using NTTS-only voices such as Kevin (en-US), this parameter is required and must be set to <code>neural</code>. If the engine is not specified, or is set to <code>standard</code>, this will result in an error. </p> <p>Type: String</p> <p>Valid Values: <code>standard</code> | <code>neural</code> </p> <p>Required: Yes</p> <p> <b>Standard voices</b> </p> <p>For standard voices, this is not required; the engine parameter defaults to <code>standard</code>. If the engine is not specified, or is set to <code>standard</code> and an NTTS-only voice is selected, this will result in an error. </p>',
            }),
          ),
          LanguageCode: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                '<p>Optional language code for the Synthesize Speech request. This is only necessary if using a bilingual voice, such as Aditi, which can be used for either Indian English (en-IN) or Hindi (hi-IN). </p> <p>If a bilingual voice is used and no language code is specified, Amazon Polly uses the default language of the bilingual voice. The default language for any voice is the one returned by the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation for the <code>LanguageCode</code> parameter. For example, if no language code is specified, Aditi will use Indian English rather than Hindi.</p>',
            }),
          ),
          LexiconNames: Schema.optionalKey(
            Schema.Array(LexiconNameSchema)
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  'List of one or more pronunciation lexicon names you want the service to apply during synthesis. Lexicons are applied only if the language of the lexicon is the same as the language of the voice. For information about storing lexicons, see <a href="https://docs.aws.amazon.com/polly/latest/dg/API_PutLexicon.html">PutLexicon</a>.',
              }),
          ),
          OutputFormat: Schema.Literals(['json', 'mp3', 'ogg_vorbis', 'pcm']).annotate({
            description:
              '<p> The format in which the returned output will be encoded. For audio stream, this will be mp3, ogg_vorbis, or pcm. For speech marks, this will be json. </p> <p>When pcm is used, the content returned is audio/pcm in a signed 16-bit, 1 channel (mono), little-endian format. </p>',
          }),
          SampleRate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The audio frequency specified in Hz.</p> <p>The valid values for mp3 and ogg_vorbis are "8000", "16000", "22050", and "24000". The default value for standard voices is "22050". The default value for neural voices is "24000".</p> <p>Valid values for pcm are "8000" and "16000" The default value is "16000". </p>',
            }),
          ),
          SpeechMarkTypes: Schema.optionalKey(
            Schema.Array(SpeechMarkTypeSchema)
              .check(Schema.isMaxLength(4))
              .annotate({ description: 'The type of speech marks returned for the input text.' }),
          ),
          Text: Schema.String.annotate({
            description:
              ' Input text to synthesize. If you specify <code>ssml</code> as the <code>TextType</code>, follow the SSML format for the input text. ',
          }),
          TextType: Schema.optionalKey(
            Schema.Literals(['ssml', 'text']).annotate({
              description:
                ' Specifies whether the input text is plain text or SSML. The default value is plain text. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/ssml.html">Using SSML</a>.',
            }),
          ),
          VoiceId: Schema.Literals([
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
          ]).annotate({
            description:
              ' Voice ID to use for the synthesis. You can get a list of available voice IDs by calling the <a href="https://docs.aws.amazon.com/polly/latest/dg/API_DescribeVoices.html">DescribeVoices</a> operation. ',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
