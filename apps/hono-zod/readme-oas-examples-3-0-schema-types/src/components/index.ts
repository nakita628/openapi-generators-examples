import * as z from 'zod'

export const StringEnumSchema = z.enum(['available', 'pending', 'sold'])

export type StringEnum = z.infer<typeof StringEnumSchema>

type CircularType = { string?: string; children?: CircularType[] }

export const CircularSchema: z.ZodType<CircularType> = z.object({
  string: z.string().exactOptional(),
  children: z.array(z.lazy(() => CircularSchema)).exactOptional(),
})

export type Circular = z.infer<typeof CircularSchema>
