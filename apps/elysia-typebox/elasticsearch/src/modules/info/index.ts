import { Elysia } from 'elysia'
import {
  TypesByteSizeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesNameSchema,
  TypesUnitMillisSchema,
  NodesTypesClientSchema,
  NodesTypesContextSchema,
  NodesTypesHttpSchema,
  NodesTypesHttpRouteSchema,
  NodesTypesHttpRouteRequestsSchema,
  NodesTypesHttpRouteResponsesSchema,
  NodesTypesIngestSchema,
  NodesTypesIngestStatsSchema,
  NodesTypesIngestTotalSchema,
  NodesTypesKeyedProcessorSchema,
  NodesTypesProcessorSchema,
  NodesTypesScriptingSchema,
  NodesTypesSizeHttpHistogramSchema,
  NodesTypesThreadCountSchema,
  NodesTypesTimeHttpHistogramSchema,
} from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({
    TypesByteSize: TypesByteSizeSchema,
    TypesDuration: TypesDurationSchema,
    TypesDurationValueUnitMillis: TypesDurationValueUnitMillisSchema,
    TypesName: TypesNameSchema,
    TypesUnitMillis: TypesUnitMillisSchema,
    NodesTypesClient: NodesTypesClientSchema,
    NodesTypesContext: NodesTypesContextSchema,
    NodesTypesHttp: NodesTypesHttpSchema,
    NodesTypesHttpRoute: NodesTypesHttpRouteSchema,
    NodesTypesHttpRouteRequests: NodesTypesHttpRouteRequestsSchema,
    NodesTypesHttpRouteResponses: NodesTypesHttpRouteResponsesSchema,
    NodesTypesIngest: NodesTypesIngestSchema,
    NodesTypesIngestStats: NodesTypesIngestStatsSchema,
    NodesTypesIngestTotal: NodesTypesIngestTotalSchema,
    NodesTypesKeyedProcessor: NodesTypesKeyedProcessorSchema,
    NodesTypesProcessor: NodesTypesProcessorSchema,
    NodesTypesScripting: NodesTypesScriptingSchema,
    NodesTypesSizeHttpHistogram: NodesTypesSizeHttpHistogramSchema,
    NodesTypesThreadCount: NodesTypesThreadCountSchema,
    NodesTypesTimeHttpHistogram: NodesTypesTimeHttpHistogramSchema,
  })
  .get('/_info/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: InfoModel.clusterInfoParams,
    response: { 200: InfoModel.clusterInfoResponse200 },
    detail: {
      tags: ['cluster'],
      summary: 'Get cluster subsystem info',
      description:
        'Returns basic information about the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
      operationId: 'cluster-info',
    },
  })
