import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SentimentAnalysisRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        z.object({
          api_key: z.string().meta({ description: 'Your API Key' }),
          text: z
            .string()
            .meta({
              description: 'The text that you want to analyze. It should not contain HTML tags.',
            })
            .exactOptional(),
        }),
      ),
    },
  },
}
