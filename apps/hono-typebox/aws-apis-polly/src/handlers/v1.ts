import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { LexiconNameSchema, SpeechMarkTypeSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/lexicons/:LexiconName',
    tbValidator(
      'param',
      Type.Object({ LexiconName: Type.String({ pattern: '[0-9A-Za-z]{1,20}' }) }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/lexicons/:LexiconName',
    tbValidator(
      'param',
      Type.Object({ LexiconName: Type.String({ pattern: '[0-9A-Za-z]{1,20}' }) }),
    ),
    tbValidator(
      'header',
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
    tbValidator(
      'json',
      Type.Object({
        Content: Type.String({ description: 'Content of the PLS lexicon as string data.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/lexicons/:LexiconName',
    tbValidator(
      'param',
      Type.Object({ LexiconName: Type.String({ pattern: '[0-9A-Za-z]{1,20}' }) }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/voices',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/synthesisTasks/:TaskId',
    tbValidator(
      'param',
      Type.Object({ TaskId: Type.String({ pattern: '^[a-zA-Z0-9_-]{1,100}$' }) }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/lexicons',
    tbValidator(
      'query',
      Type.Object({ NextToken: Type.Optional(Type.String({ minLength: 0, maxLength: 4096 })) }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/synthesisTasks',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/synthesisTasks',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/speech',
    tbValidator(
      'header',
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
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
