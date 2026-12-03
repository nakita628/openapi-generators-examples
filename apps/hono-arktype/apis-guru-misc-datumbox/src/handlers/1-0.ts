import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const _10Handler = new Hono()
  .post(
    '/1.0/AdultContentDetection.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/CommercialDetection.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/DocumentSimilarity.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'copy?': type('string').describe('The second text. It should not contain HTML tags.'),
        'original?': type('string').describe('The first text. It should not contain HTML tags.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/EducationalDetection.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/GenderDetection.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/KeywordExtraction.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'n?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5')
          .describe('The number of keyword combinations (n-grams) that you wish to extract.'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/LanguageDetection.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/ReadabilityAssessment.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SentimentAnalysis.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SpamDetection.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SubjectivityAnalysis.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TextExtraction.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe('The HTML source of the webpage.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TopicClassification.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TwitterSentimentAnalysis.json',
    sValidator(
      'form',
      type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe('The text of the tweet that we evaluate.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
