import * as z from 'zod'

export const TopSchema = z
  .object({
    cat: z.object({ subcategories: z.array(z.unknown()).exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'top' })

export type Top = z.infer<typeof TopSchema>
