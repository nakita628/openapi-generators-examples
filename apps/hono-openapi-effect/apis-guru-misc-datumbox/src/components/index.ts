import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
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
    },
  },
}
