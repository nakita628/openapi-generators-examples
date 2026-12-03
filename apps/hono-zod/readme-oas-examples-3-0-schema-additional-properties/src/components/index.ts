import * as z from 'zod'

export const RefSchema = z.int()

export type Ref = z.infer<typeof RefSchema>

export const RefWithRefSchema = z.object({
  code: z.int().exactOptional(),
  text: z.string().exactOptional(),
  array: z.array(RefSchema).exactOptional(),
})

export type RefWithRef = z.infer<typeof RefWithRefSchema>
