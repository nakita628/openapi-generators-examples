import { t, type UnwrapSchema } from 'elysia'
import { DatasourceSchema } from '../../components/schemas'

export const DatasourcesModel = {
  getAllDataSourcesResponse200: t.Object({
    action: t.Literal('getAllDataSources', { description: 'The id of the action' }),
    data: t.Object({ datasources: t.Array(DatasourceSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  createDataSourceResponse200: t.Object({
    action: t.Literal('createDataSource', { description: 'The id of the action' }),
    data: t.Object(
      { datasources: t.Array(DatasourceSchema) },
      { description: 'Information about the data sources' },
    ),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  ReloadAllDatasourcesAllNodesResponse200: t.Object({
    action: t.Literal('ReloadAllDatasourcesAllNodes', { description: 'The id of the action' }),
    data: t.String({
      example: 'Data for all nodes, for all configured data sources are going to be updated',
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  ReloadOneDatasourceAllNodesParams: t.Object({
    datasourceId: t.String({ example: 'test-data-source' }),
  }),
  ReloadOneDatasourceAllNodesResponse200: t.Object({
    action: t.Literal('ReloadOneDatasourceAllNodes', { description: 'The id of the action' }),
    data: t.String({
      example: "Data for all nodes, for the 'test-data-source' data source are going to be updated",
    }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  getDataSourceParams: t.Object({ datasourceId: t.String({ example: 'test-data-source' }) }),
  getDataSourceResponse200: t.Object({
    action: t.Literal('getDataSource', { description: 'The id of the action' }),
    data: t.Object({ datasources: t.Array(DatasourceSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  updateDataSourceParams: t.Object({ datasourceId: t.String({ example: 'test-data-source' }) }),
  updateDataSourceResponse200: t.Object({
    action: t.Literal('updateDataSource', { description: 'The id of the action' }),
    data: t.Object({ datasources: t.Array(DatasourceSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
  deleteDataSourceParams: t.Object({ datasourceId: t.String({ example: 'test-data-source' }) }),
  deleteDataSourceResponse200: t.Object({
    action: t.Literal('deleteDataSource', { description: 'The id of the action' }),
    data: t.Object({ datasources: t.Array(DatasourceSchema) }),
    result: t.UnionEnum(['success', 'error'], {
      description: 'Result of the request',
      default: undefined,
    }),
  }),
} as const

export type DatasourcesModel = {
  [k in keyof typeof DatasourcesModel]: UnwrapSchema<(typeof DatasourcesModel)[k]>
}
