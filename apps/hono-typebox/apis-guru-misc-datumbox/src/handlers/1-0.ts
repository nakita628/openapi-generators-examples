import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const _10Handler = new Hono()
  .post(
    '/1.0/AdultContentDetection.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/CommercialDetection.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/DocumentSimilarity.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        copy: Type.Optional(
          Type.String({ description: 'The second text. It should not contain HTML tags.' }),
        ),
        original: Type.Optional(
          Type.String({ description: 'The first text. It should not contain HTML tags.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/EducationalDetection.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/GenderDetection.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/KeywordExtraction.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        n: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/LanguageDetection.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/ReadabilityAssessment.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SentimentAnalysis.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SpamDetection.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SubjectivityAnalysis.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TextExtraction.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(Type.String({ description: 'The HTML source of the webpage.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TopicClassification.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TwitterSentimentAnalysis.json',
    tbValidator(
      'form',
      Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({ description: 'The text of the tweet that we evaluate.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
