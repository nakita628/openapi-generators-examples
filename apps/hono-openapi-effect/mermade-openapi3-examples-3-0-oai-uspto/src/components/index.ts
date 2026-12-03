import { Schema } from 'effect'

export const DataSetListSchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  apis: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        apiKey: Schema.optionalKey(
          Schema.String.annotate({ description: 'To be used as a dataset parameter value' }),
        ),
        apiVersionNumber: Schema.optionalKey(
          Schema.String.annotate({ description: 'To be used as a version parameter value' }),
        ),
        apiUrl: Schema.optionalKey(
          Schema.String.annotate({ description: "The URL describing the dataset's fields" }),
        ),
        apiDocumentationUrl: Schema.optionalKey(
          Schema.String.annotate({ description: 'A URL to the API console for each API' }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'dataSetList' })

export type DataSetList = Schema.Schema.Type<typeof DataSetListSchema>
