import { Elysia } from 'elysia'
import {
  CommonAcknowledgedResponseBaseSchema,
  CommonDateTimeSchema,
  CommonErrorCauseSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonNameSchema,
  CommonNodeStatisticsSchema,
  CommonStringOrStringArraySchema,
  CommonUnitMillisSchema,
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  NodesCommonNodesResponseBaseSchema,
} from '../../components/schemas'
import { DanglingModel } from './model'

export const dangling = new Elysia()
  .model({
    CommonAcknowledgedResponseBase: CommonAcknowledgedResponseBaseSchema,
    CommonDateTime: CommonDateTimeSchema,
    CommonErrorCause: CommonErrorCauseSchema,
    CommonId: CommonIdSchema,
    CommonIds: CommonIdsSchema,
    CommonName: CommonNameSchema,
    CommonNodeStatistics: CommonNodeStatisticsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonUnitMillis: CommonUnitMillisSchema,
    DanglingIndicesListDanglingIndicesDanglingIndex:
      DanglingIndicesListDanglingIndicesDanglingIndexSchema,
    NodesCommonNodesResponseBase: NodesCommonNodesResponseBaseSchema,
  })
  .get('/_dangling', ({ query }) => { throw new Error('Not implemented') }, {
    query: DanglingModel.danglingIndicesListDanglingIndices0Query,
    response: { 200: DanglingModel.danglingIndicesListDanglingIndices0Response200 },
    detail: {
      tags: [],
      description: 'Returns all dangling indexes.',
      operationId: 'dangling_indices.list_dangling_indices.0',
    },
  })
  .post('/_dangling/:index_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DanglingModel.danglingIndicesImportDanglingIndex0Params,
    query: DanglingModel.danglingIndicesImportDanglingIndex0Query,
    response: { 202: 'CommonAcknowledgedResponseBase' },
    detail: {
      tags: [],
      description: 'Imports the specified dangling index.',
      operationId: 'dangling_indices.import_dangling_index.0',
    },
  })
  .delete('/_dangling/:index_uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DanglingModel.danglingIndicesDeleteDanglingIndex0Params,
    query: DanglingModel.danglingIndicesDeleteDanglingIndex0Query,
    response: { 202: 'CommonAcknowledgedResponseBase' },
    detail: {
      tags: [],
      description: 'Deletes the specified dangling index.',
      operationId: 'dangling_indices.delete_dangling_index.0',
    },
  })
