import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Schema.Struct({
        api_key: Schema.String.annotate({ description: 'Your API Key' }),
        text: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    },
  },
}

export const post10AdultContentDetectionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10CommercialDetectionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10DocumentSimilarityJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      copy: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The second text. It should not contain HTML tags.',
        }),
      ),
      original: Schema.optionalKey(
        Schema.String.annotate({ description: 'The first text. It should not contain HTML tags.' }),
      ),
    }),
  ),
})

export const post10EducationalDetectionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10GenderDetectionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10KeywordExtractionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(5))
          .annotate({
            description: 'The number of keyword combinations (n-grams) that you wish to extract.',
          }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10LanguageDetectionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10ReadabilityAssessmentJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10SentimentAnalysisJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10SpamDetectionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10SubjectivityAnalysisJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10TextExtractionJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({ description: 'The HTML source of the webpage.' }),
      ),
    }),
  ),
})

export const post10TopicClassificationJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text that you want to analyze. It should not contain HTML tags.',
        }),
      ),
    }),
  ),
})

export const post10TwitterSentimentAnalysisJsonHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      api_key: Schema.String.annotate({ description: 'Your API Key' }),
      text: Schema.optionalKey(
        Schema.String.annotate({ description: 'The text of the tweet that we evaluate.' }),
      ),
    }),
  ),
})
