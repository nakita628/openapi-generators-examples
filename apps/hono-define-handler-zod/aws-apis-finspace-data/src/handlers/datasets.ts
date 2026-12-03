import { Hono } from 'hono'
import {
  getDatasetsDatasetIdChangesetsv2Handler,
  postDatasetsDatasetIdChangesetsv2Handler,
  getDatasetsDatasetIdDataviewsv2Handler,
  postDatasetsDatasetIdDataviewsv2Handler,
  getDatasetsDatasetIdChangesetsv2ChangesetIdHandler,
  putDatasetsDatasetIdChangesetsv2ChangesetIdHandler,
  getDatasetsDatasetIdDataviewsv2DataviewIdHandler,
  postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsHandler,
} from '../routes'

export const datasetsHandler = new Hono()
  .get(
    '/datasets/:datasetId/changesetsv2',
    getDatasetsDatasetIdChangesetsv2Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets/:datasetId/changesetsv2',
    postDatasetsDatasetIdChangesetsv2Handler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:datasetId/dataviewsv2',
    getDatasetsDatasetIdDataviewsv2Handler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets/:datasetId/dataviewsv2',
    postDatasetsDatasetIdDataviewsv2Handler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:datasetId/changesetsv2/:changesetId',
    getDatasetsDatasetIdChangesetsv2ChangesetIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/datasets/:datasetId/changesetsv2/:changesetId',
    putDatasetsDatasetIdChangesetsv2ChangesetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datasets/:datasetId/dataviewsv2/:dataviewId',
    getDatasetsDatasetIdDataviewsv2DataviewIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/datasets/:datasetId/dataviewsv2/:dataviewId/external-access-details',
    postDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
