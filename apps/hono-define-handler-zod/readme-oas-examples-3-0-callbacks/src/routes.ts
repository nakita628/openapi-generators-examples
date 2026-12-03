import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const postStreamsHandler = defineHandler({
  query: z.object({ callbackUrl: z.url().meta({ examples: ['https://tonys-server.com'] }) }),
  response: z
    .object({
      subscriptionId: z
        .string()
        .meta({
          description: 'this unique identifier allows management of the subscription',
          examples: ['2531329f-fb09-4ef7-887e-84e648214436'],
        }),
    })
    .meta({ description: 'subscription information' }),
})
