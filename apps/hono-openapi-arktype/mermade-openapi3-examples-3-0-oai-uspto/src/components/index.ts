import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const DataSetListSchema = type({
  'total?': 'number.integer',
  'apis?': type(
    type({
      'apiKey?': type('string').describe('To be used as a dataset parameter value'),
      'apiVersionNumber?': type('string').describe('To be used as a version parameter value'),
      'apiUrl?': type('string').describe("The URL describing the dataset's fields"),
      'apiDocumentationUrl?': type('string').describe('A URL to the API console for each API'),
    }),
  ).array(),
}).configure({ ref: 'dataSetList' })

export type DataSetList = typeof DataSetListSchema.infer
