import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        type({
          api_key: type('string').describe('Your API Key'),
          'text?': type('string').describe(
            'The text that you want to analyze. It should not contain HTML tags.',
          ),
        }),
      ),
    },
  },
}
