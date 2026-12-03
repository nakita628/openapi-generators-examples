import * as v from 'valibot'

export const StringEnumSchema = v.pipe(
  v.picklist(['available', 'pending', 'sold']),
  v.metadata({ ref: 'string_enum' }),
)

export type StringEnum = v.InferOutput<typeof StringEnumSchema>

type CircularType = { string?: string | undefined; children?: CircularType[] | undefined }

export const CircularSchema: v.GenericSchema<CircularType> = v.pipe(
  v.partial(v.object({ string: v.string(), children: v.array(v.lazy(() => CircularSchema)) })),
  v.metadata({ ref: 'Circular' }),
)

export type Circular = v.InferOutput<typeof CircularSchema>
