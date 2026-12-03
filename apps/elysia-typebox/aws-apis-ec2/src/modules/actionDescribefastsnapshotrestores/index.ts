import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribefastsnapshotrestoresModel } from './model'

export const actionDescribefastsnapshotrestores = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeFastSnapshotRestores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefastsnapshotrestoresModel.GET_DescribeFastSnapshotRestoresQuery,
    headers: ActionDescribefastsnapshotrestoresModel.GET_DescribeFastSnapshotRestoresHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the state of fast snapshot restores for your snapshots.',
      operationId: 'GET_DescribeFastSnapshotRestores',
    },
  })
  .post('/#Action=DescribeFastSnapshotRestores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribefastsnapshotrestoresModel.POST_DescribeFastSnapshotRestoresQuery,
    headers: ActionDescribefastsnapshotrestoresModel.POST_DescribeFastSnapshotRestoresHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the state of fast snapshot restores for your snapshots.',
      operationId: 'POST_DescribeFastSnapshotRestores',
    },
  })
