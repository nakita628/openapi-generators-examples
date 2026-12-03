import { Type } from 'typebox'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Type.Object({
        api_key: Type.String({ description: 'Your API Key' }),
        text: Type.Optional(
          Type.String({
            description: 'The text that you want to analyze. It should not contain HTML tags.',
          }),
        ),
      }),
    },
  },
}
