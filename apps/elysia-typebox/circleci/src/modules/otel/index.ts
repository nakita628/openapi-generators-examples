import { Elysia, t } from 'elysia'
import {
  CreateExporterRequestSchema,
  ExporterSchema,
  ExporterListSchema,
} from '../../components/schemas'
import { OtelModel } from './model'

export const otel = new Elysia()
  .model({
    CreateExporterRequest: CreateExporterRequestSchema,
    Exporter: ExporterSchema,
    ExporterList: ExporterListSchema,
  })
  .get('/otel/exporters', ({ query }) => { throw new Error('Not implemented') }, {
    query: OtelModel.listOtelExportersQuery,
    response: {
      200: 'ExporterList',
      400: OtelModel.listOtelExportersResponse400,
      401: OtelModel.listOtelExportersResponse401,
      404: OtelModel.listOtelExportersResponse404,
      500: OtelModel.listOtelExportersResponse500,
    },
    detail: {
      tags: ['OTel'],
      summary: '🧪 List OTLP exporters',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Returns a list of OTLP exporter configurations for the given organization.',
      operationId: 'listOtelExporters',
    },
  })
  .post('/otel/exporters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateExporterRequest',
    response: {
      201: 'Exporter',
      400: OtelModel.createOtelExporterResponse400,
      401: OtelModel.createOtelExporterResponse401,
      404: OtelModel.createOtelExporterResponse404,
      500: OtelModel.createOtelExporterResponse500,
    },
    detail: {
      tags: ['OTel'],
      summary: '🧪 Create an OTLP exporter',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Creates a new OTLP exporter configuration for the given organization. A maximum of 5 exporter configurations are allowed per organization.',
      operationId: 'createOtelExporter',
    },
  })
  .delete('/otel/exporters/:otel_exporter_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OtelModel.deleteOtelExporterParams,
    response: {
      204: t.Void(),
      400: OtelModel.deleteOtelExporterResponse400,
      401: OtelModel.deleteOtelExporterResponse401,
      404: OtelModel.deleteOtelExporterResponse404,
      500: OtelModel.deleteOtelExporterResponse500,
    },
    detail: {
      tags: ['OTel'],
      summary: '🧪 Delete an OTLP exporter',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\n[__EXPERIMENTAL__] Deletes an OTLP exporter configuration by ID.',
      operationId: 'deleteOtelExporter',
    },
  })
