import { t, type UnwrapSchema } from 'elysia'

export const OtelModel = {
  listOtelExportersQuery: t.Object({ 'org-id': t.String({ format: 'uuid' }) }),
  listOtelExportersResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  listOtelExportersResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listOtelExportersResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  listOtelExportersResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  createOtelExporterResponse400: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createOtelExporterResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createOtelExporterResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  createOtelExporterResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
  deleteOtelExporterParams: t.Object({ otel_exporter_id: t.String({ format: 'uuid' }) }),
  deleteOtelExporterResponse400: t.Object(
    { message: t.Optional(t.String({ default: 'Unexpected request body provided.' })) },
    { additionalProperties: false },
  ),
  deleteOtelExporterResponse401: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteOtelExporterResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  deleteOtelExporterResponse500: t.Object(
    { message: t.Optional(t.String({ default: 'Internal server error.' })) },
    { additionalProperties: false },
  ),
} as const

export type OtelModel = { [k in keyof typeof OtelModel]: UnwrapSchema<(typeof OtelModel)[k]> }
