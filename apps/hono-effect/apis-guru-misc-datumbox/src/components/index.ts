import { Schema } from 'effect'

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
