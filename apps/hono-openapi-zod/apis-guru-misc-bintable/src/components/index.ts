import * as z from 'zod'

export const ResponseItemSchema = z
  .object({
    data: z.object({}),
    message: z.string().meta({ examples: ['SUCCESS'] }),
    result: z.int().meta({ examples: [200] }),
  })
  .meta({ ref: 'ResponseItem' })

export type ResponseItem = z.infer<typeof ResponseItemSchema>
