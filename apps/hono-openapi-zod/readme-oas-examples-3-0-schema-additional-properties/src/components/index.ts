import * as z from 'zod'

export const RefSchema = z.int().meta({ ref: 'ref' })

export type Ref = z.infer<typeof RefSchema>

export const RefWithRefSchema = z
  .object({
    code: z.int().exactOptional(),
    text: z.string().exactOptional(),
    array: z.array(RefSchema).exactOptional(),
  })
  .meta({ ref: 'ref-with-ref' })

export type RefWithRef = z.infer<typeof RefWithRefSchema>
