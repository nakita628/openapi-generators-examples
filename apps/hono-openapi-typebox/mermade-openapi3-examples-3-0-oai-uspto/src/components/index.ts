import { Type, type Static } from 'typebox'

export const DataSetListSchema = Type.Object(
  {
    total: Type.Optional(Type.Integer()),
    apis: Type.Optional(
      Type.Array(
        Type.Object({
          apiKey: Type.Optional(
            Type.String({ description: 'To be used as a dataset parameter value' }),
          ),
          apiVersionNumber: Type.Optional(
            Type.String({ description: 'To be used as a version parameter value' }),
          ),
          apiUrl: Type.Optional(
            Type.String({ description: "The URL describing the dataset's fields" }),
          ),
          apiDocumentationUrl: Type.Optional(
            Type.String({ description: 'A URL to the API console for each API' }),
          ),
        }),
      ),
    ),
  },
  { ref: 'dataSetList' },
)

export type DataSetList = Static<typeof DataSetListSchema>
