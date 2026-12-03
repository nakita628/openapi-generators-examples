import { t, type UnwrapSchema } from 'elysia'

export const DatasetsModel = {
  getDatasetsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postDatasetsHeaders: t.Object({ 'content-type': t.String() }),
  getDatasetsByDatasetIdParams: t.Object({ datasetId: t.String() }),
  deleteDatasetsByDatasetIdParams: t.Object({ datasetId: t.String() }),
  optionsDatasetsByDatasetIdParams: t.Object({ datasetId: t.String() }),
  patchDatasetsByDatasetIdParams: t.Object({ datasetId: t.String() }),
  patchDatasetsByDatasetIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type DatasetsModel = {
  [k in keyof typeof DatasetsModel]: UnwrapSchema<(typeof DatasetsModel)[k]>
}
