import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: v.object({
        api_key: v.pipe(v.string(), v.description('Your API Key')),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('The text that you want to analyze. It should not contain HTML tags.'),
          ),
        ),
      }),
    },
  },
}

export const post10AdultContentDetectionJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10CommercialDetectionJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10DocumentSimilarityJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    copy: v.optional(
      v.pipe(v.string(), v.description('The second text. It should not contain HTML tags.')),
    ),
    original: v.optional(
      v.pipe(v.string(), v.description('The first text. It should not contain HTML tags.')),
    ),
  }),
})

export const post10EducationalDetectionJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10GenderDetectionJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10KeywordExtractionJsonHandler = defineHandler({
  form: v.object({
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
})

export const post10LanguageDetectionJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10ReadabilityAssessmentJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10SentimentAnalysisJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10SpamDetectionJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10SubjectivityAnalysisJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10TextExtractionJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(v.pipe(v.string(), v.description('The HTML source of the webpage.'))),
  }),
})

export const post10TopicClassificationJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description('The text that you want to analyze. It should not contain HTML tags.'),
      ),
    ),
  }),
})

export const post10TwitterSentimentAnalysisJsonHandler = defineHandler({
  form: v.object({
    api_key: v.pipe(v.string(), v.description('Your API Key')),
    text: v.optional(v.pipe(v.string(), v.description('The text of the tweet that we evaluate.'))),
  }),
})
