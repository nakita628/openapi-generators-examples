import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        v.object({
          api_key: v.pipe(v.string(), v.description('Your API Key')),
          text: v.optional(
            v.pipe(
              v.string(),
              v.description('The text that you want to analyze. It should not contain HTML tags.'),
            ),
          ),
        }),
      ),
    },
  },
}
