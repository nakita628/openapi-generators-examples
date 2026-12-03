import { Elysia } from 'elysia'
import {
  CleanTombstonesOutputBodySchema,
  DataStructSchema,
  DeleteSeriesOutputBodySchema,
  ErrorSchema,
  SnapshotOutputBodySchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    CleanTombstonesOutputBody: CleanTombstonesOutputBodySchema,
    DataStruct: DataStructSchema,
    DeleteSeriesOutputBody: DeleteSeriesOutputBodySchema,
    Error: ErrorSchema,
    SnapshotOutputBody: SnapshotOutputBodySchema,
  })
  .put('/admin/tsdb/delete_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.deleteSeriesPutQuery,
    response: { 200: 'DeleteSeriesOutputBody', default: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Delete series matching selectors via PUT',
      description: 'Deletes data for a selection of series in a time range using PUT method.',
      operationId: 'deleteSeriesPut',
    },
  })
  .post('/admin/tsdb/delete_series', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.deleteSeriesPostQuery,
    response: { 200: 'DeleteSeriesOutputBody', default: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Delete series matching selectors',
      description: 'Deletes data for a selection of series in a time range.',
      operationId: 'deleteSeriesPost',
    },
  })
  .put('/admin/tsdb/clean_tombstones', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CleanTombstonesOutputBody', default: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Clean tombstones in the TSDB via PUT',
      description:
        'Removes deleted data from disk and cleans up existing tombstones using PUT method.',
      operationId: 'cleanTombstonesPut',
    },
  })
  .post('/admin/tsdb/clean_tombstones', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CleanTombstonesOutputBody', default: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Clean tombstones in the TSDB',
      description: 'Removes deleted data from disk and cleans up existing tombstones.',
      operationId: 'cleanTombstonesPost',
    },
  })
  .put('/admin/tsdb/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.snapshotPutQuery,
    response: { 200: 'SnapshotOutputBody', default: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Create a snapshot of the TSDB via PUT',
      description: 'Creates a snapshot of all current data using PUT method.',
      operationId: 'snapshotPut',
    },
  })
  .post('/admin/tsdb/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.snapshotPostQuery,
    response: { 200: 'SnapshotOutputBody', default: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Create a snapshot of the TSDB',
      description: 'Creates a snapshot of all current data.',
      operationId: 'snapshotPost',
    },
  })
