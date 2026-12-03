import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const vocabularySummaryHandler = new Hono().post(
  '/vocabulary-summary/:InstanceId',
  sValidator(
    'param',
    v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }),
  ),
  sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
  sValidator(
    'header',
    v.partial(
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
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        MaxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          v.description('The maximum number of results to return per page.'),
        ),
        NextToken: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(131070)),
          v.description(
            'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
          ),
        ),
        State: v.pipe(
          v.picklist(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS']),
          v.description('The current state of the custom vocabulary.'),
        ),
        NameStartsWith: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-zA-Z._-]+/), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description('The starting pattern of the name of the vocabulary.'),
        ),
        LanguageCode: v.pipe(
          v.picklist([
            'ar-AE',
            'de-CH',
            'de-DE',
            'en-AB',
            'en-AU',
            'en-GB',
            'en-IE',
            'en-IN',
            'en-US',
            'en-WL',
            'es-ES',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'pt-BR',
            'pt-PT',
            'zh-CN',
            'en-NZ',
            'en-ZA',
          ]),
          v.description(
            'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
