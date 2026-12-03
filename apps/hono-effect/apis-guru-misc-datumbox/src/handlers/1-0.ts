import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const _10Handler = new Hono()
  .post(
    '/1.0/AdultContentDetection.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/CommercialDetection.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/DocumentSimilarity.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          copy: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The second text. It should not contain HTML tags.',
            }),
          ),
          original: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The first text. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/EducationalDetection.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/GenderDetection.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/KeywordExtraction.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          n: Schema.optionalKey(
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
                Schema.isLessThanOrEqualTo(5),
              )
              .annotate({
                description:
                  'The number of keyword combinations (n-grams) that you wish to extract.',
              }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/LanguageDetection.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/ReadabilityAssessment.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SentimentAnalysis.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SpamDetection.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/SubjectivityAnalysis.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TextExtraction.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The HTML source of the webpage.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TopicClassification.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/1.0/TwitterSentimentAnalysis.json',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ description: 'Your API Key' }),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'The text of the tweet that we evaluate.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
