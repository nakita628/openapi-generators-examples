import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const _10Handler = new Hono()
  .post(
    '/1.0/AdultContentDetection.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/CommercialDetection.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/DocumentSimilarity.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        copy: v.optional(
          v.pipe(v.string(), v.description('The second text. It should not contain HTML tags.')),
        ),
        original: v.optional(
          v.pipe(v.string(), v.description('The first text. It should not contain HTML tags.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/EducationalDetection.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/GenderDetection.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/KeywordExtraction.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        n: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(5),
            ),
            v.description('The number of keyword combinations (n-grams) that you wish to extract.'),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/LanguageDetection.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/ReadabilityAssessment.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SentimentAnalysis.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SpamDetection.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SubjectivityAnalysis.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TextExtraction.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(v.pipe(v.string(), v.description('The HTML source of the webpage.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TopicClassification.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TwitterSentimentAnalysis.json',
    sValidator(
      'form',
      v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(v.string(), v.description('The text of the tweet that we evaluate.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
