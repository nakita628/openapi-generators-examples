import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: z.object({
        api_key: z.string().meta({ description: 'Your API Key' }),
        text: z
          .string()
          .meta({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          })
          .exactOptional(),
      }),
    },
  },
}

export const post10AdultContentDetectionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10CommercialDetectionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10DocumentSimilarityJsonHandler = defineHandler({
  form: z.object({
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
})

export const post10EducationalDetectionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10GenderDetectionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10KeywordExtractionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    n: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5),
      )
      .meta({
        description: 'The number of keyword combinations (n-grams) that you wish to extract.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10LanguageDetectionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10ReadabilityAssessmentJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10SentimentAnalysisJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10SpamDetectionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10SubjectivityAnalysisJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10TextExtractionJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z.string().meta({ description: 'The HTML source of the webpage.' }).exactOptional(),
  }),
})

export const post10TopicClassificationJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text that you want to analyze. It should not contain HTML tags.' })
      .exactOptional(),
  }),
})

export const post10TwitterSentimentAnalysisJsonHandler = defineHandler({
  form: z.object({
    api_key: z.string().meta({ description: 'Your API Key' }),
    text: z
      .string()
      .meta({ description: 'The text of the tweet that we evaluate.' })
      .exactOptional(),
  }),
})
