import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { LexiconNameSchema, SpeechMarkTypeSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/lexicons/:LexiconName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LexiconName: Schema.String.check(Schema.isPattern(/[0-9A-Za-z]{1,20}/)) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LexiconName: Schema.String.check(Schema.isPattern(/[0-9A-Za-z]{1,20}/)) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LexiconName: Schema.String.check(Schema.isPattern(/[0-9A-Za-z]{1,20}/)) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ TaskId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,100}$/)) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
