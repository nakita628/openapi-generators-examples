import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  apiGetParams: t.Object({
    version: t.String({ pattern: '^1$' }),
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  apiGetHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiGetResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ dueDate: t.Union([t.String(), t.Null()]) }),
    }),
  }),
  apiGetResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  apiSetParams: t.Object({
    version: t.String({ pattern: '^1$' }),
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  apiSetHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiSetBody: t.Object({
    dueDate: t.String({ description: 'ISO 8601 formatted date time string' }),
  }),
  apiSetResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiSetResponse201: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiSetResponse400: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiSetResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  apiSetResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiRemoveParams: t.Object({
    version: t.String({ pattern: '^1$' }),
    fileId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  apiRemoveHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  apiRemoveResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  apiRemoveResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  apiRemoveResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
