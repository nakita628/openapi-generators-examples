import { Elysia } from 'elysia'
import {
  TypesAcknowledgedResponseBaseSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesUnitMillisSchema,
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
} from '../../components/schemas'
import { DanglingModel } from './model'

export const dangling = new Elysia()
  .model({
    TypesAcknowledgedResponseBase: TypesAcknowledgedResponseBaseSchema,
    TypesEpochTimeUnitMillis: TypesEpochTimeUnitMillisSchema,
    TypesId: TypesIdSchema,
    TypesIds: TypesIdsSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    DanglingIndicesListDanglingIndicesDanglingIndex:
      DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  })
  .post('/_dangling/:index_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DanglingModel.danglingIndicesImportDanglingIndexParams,
    query: DanglingModel.danglingIndicesImportDanglingIndexQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['indices'],
      summary: 'Import a dangling index',
      description:
        'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'dangling-indices-import-dangling-index',
    },
  })
  .delete('/_dangling/:index_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DanglingModel.danglingIndicesDeleteDanglingIndexParams,
    query: DanglingModel.danglingIndicesDeleteDanglingIndexQuery,
    response: { 200: 'TypesAcknowledgedResponseBase' },
    detail: {
      tags: ['indices'],
      summary: 'Delete a dangling index',
      description:
        'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'dangling-indices-delete-dangling-index',
    },
  })
  .get('/_dangling', () => { throw new Error('Not implemented') }, {
    response: { 200: DanglingModel.danglingIndicesListDanglingIndicesResponse200 },
    detail: {
      tags: ['indices'],
      summary: 'Get the dangling indices',
      description:
        'If Elasticsearch encounters index data that is absent from the current cluster state, those indices are considered to be dangling.\nFor example, this can happen if you delete more than `cluster.indices.tombstones.size` indices while an Elasticsearch node is offline.\n\nUse this API to list dangling indices, which you can then import or delete.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
      operationId: 'dangling-indices-list-dangling-indices',
    },
  })
