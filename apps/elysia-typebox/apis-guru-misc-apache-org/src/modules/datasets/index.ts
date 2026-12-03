import { Elysia } from 'elysia'
import {
  BasicDAGRunSchema,
  CollectionInfoSchema,
  DagScheduleDatasetReferenceSchema,
  DagStateSchema,
  DatasetSchema,
  DatasetCollectionSchema,
  DatasetEventSchema,
  DatasetEventCollectionSchema,
  ErrorSchema,
  TaskOutletDatasetReferenceSchema,
} from '../../components/schemas'
import { DatasetsModel } from './model'

export const datasets = new Elysia()
  .model({
    BasicDAGRun: BasicDAGRunSchema,
    CollectionInfo: CollectionInfoSchema,
    DagScheduleDatasetReference: DagScheduleDatasetReferenceSchema,
    DagState: DagStateSchema,
    Dataset: DatasetSchema,
    DatasetCollection: DatasetCollectionSchema,
    DatasetEvent: DatasetEventSchema,
    DatasetEventCollection: DatasetEventCollectionSchema,
    Error: ErrorSchema,
    TaskOutletDatasetReference: TaskOutletDatasetReferenceSchema,
  })
  .get('/datasets', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatasetsModel.get_datasetsQuery,
    response: { 200: 'DatasetCollection', 401: 'Error', 403: 'Error' },
    detail: { tags: ['Dataset'], summary: 'List datasets', operationId: 'get_datasets' },
  })
  .get('/datasets/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatasetsModel.get_dataset_eventsQuery,
    response: { 200: 'DatasetEventCollection', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Dataset'],
      summary: 'Get dataset events',
      description: 'Get dataset events',
      operationId: 'get_dataset_events',
    },
  })
  .get('/datasets/:uri', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetsModel.get_datasetParams,
    response: { 200: 'Dataset', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Dataset'],
      summary: 'Get a dataset',
      description: 'Get a dataset by uri.',
      operationId: 'get_dataset',
    },
  })
