import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: type({
        api_key: type('string').describe('Your API Key'),
        'text?': type('string').describe(
          'The text that you want to analyze. It should not contain HTML tags.',
        ),
      }),
    },
  },
}

export const post10AdultContentDetectionJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10CommercialDetectionJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10DocumentSimilarityJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'copy?': type('string').describe('The second text. It should not contain HTML tags.'),
      'original?': type('string').describe('The first text. It should not contain HTML tags.'),
    })['~standard'],
  },
})

export const post10EducationalDetectionJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10GenderDetectionJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10KeywordExtractionJsonHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const post10LanguageDetectionJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10ReadabilityAssessmentJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10SentimentAnalysisJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10SpamDetectionJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10SubjectivityAnalysisJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10TextExtractionJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe('The HTML source of the webpage.'),
    })['~standard'],
  },
})

export const post10TopicClassificationJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe(
        'The text that you want to analyze. It should not contain HTML tags.',
      ),
    })['~standard'],
  },
})

export const post10TwitterSentimentAnalysisJsonHandler = defineHandler({
  form: {
    '~standard': type({
      api_key: type('string').describe('Your API Key'),
      'text?': type('string').describe('The text of the tweet that we evaluate.'),
    })['~standard'],
  },
})
