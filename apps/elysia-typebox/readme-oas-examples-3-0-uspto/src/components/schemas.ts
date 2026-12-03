import { t } from 'elysia'

export const DataSetListSchema = t.Object({
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  apis: t.Optional(
    t.Array(
      t.Object({
        apiKey: t.Optional(t.String({ description: 'To be used as a dataset parameter value' })),
        apiVersionNumber: t.Optional(
          t.String({ description: 'To be used as a version parameter value' }),
        ),
        apiUrl: t.Optional(t.String({ description: "The URL describing the dataset's fields" })),
        apiDocumentationUrl: t.Optional(
          t.String({ description: 'A URL to the API console for each API' }),
        ),
      }),
    ),
  ),
})
