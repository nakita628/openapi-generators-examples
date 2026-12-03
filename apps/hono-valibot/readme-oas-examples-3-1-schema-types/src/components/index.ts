import * as v from 'valibot'

export const StringEnumSchema = v.picklist(['available', 'pending', 'sold'])

export type StringEnum = v.InferOutput<typeof StringEnumSchema>

type CircularType = { string?: string | undefined; children?: CircularType[] | undefined }

export const CircularSchema: v.GenericSchema<CircularType> = v.partial(
  v.object({ string: v.string(), children: v.array(v.lazy(() => CircularSchema)) }),
)

export type Circular = v.InferOutput<typeof CircularSchema>
