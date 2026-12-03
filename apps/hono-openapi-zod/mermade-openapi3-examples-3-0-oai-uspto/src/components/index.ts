import * as z from 'zod'

export const DataSetListSchema = z
  .object({
    total: z.int().exactOptional(),
    apis: z
      .array(
        z.object({
          apiKey: z
            .string()
            .meta({ description: 'To be used as a dataset parameter value' })
            .exactOptional(),
          apiVersionNumber: z
            .string()
            .meta({ description: 'To be used as a version parameter value' })
            .exactOptional(),
          apiUrl: z
            .string()
            .meta({ description: "The URL describing the dataset's fields" })
            .exactOptional(),
          apiDocumentationUrl: z
            .string()
            .meta({ description: 'A URL to the API console for each API' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'dataSetList' })

export type DataSetList = z.infer<typeof DataSetListSchema>
