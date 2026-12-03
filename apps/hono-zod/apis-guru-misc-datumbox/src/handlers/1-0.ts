import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const _10Handler = new Hono()
  .post(
    '/1.0/AdultContentDetection.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/CommercialDetection.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/DocumentSimilarity.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        copy: z
          .string()
          .meta({ description: 'The second text. It should not contain HTML tags.' })
          .exactOptional(),
        original: z
          .string()
          .meta({ description: 'The first text. It should not contain HTML tags.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/EducationalDetection.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/GenderDetection.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/KeywordExtraction.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        n: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5),
          )
          .meta({
            description: 'The number of keyword combinations (n-grams) that you wish to extract.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/LanguageDetection.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/ReadabilityAssessment.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SentimentAnalysis.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SpamDetection.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SubjectivityAnalysis.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TextExtraction.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z.string().meta({ description: 'The HTML source of the webpage.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TopicClassification.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TwitterSentimentAnalysis.json',
    sValidator(
      'form',
      z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({ description: 'The text of the tweet that we evaluate.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
