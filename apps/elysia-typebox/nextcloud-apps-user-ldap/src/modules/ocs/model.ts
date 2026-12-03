import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  configapiCreateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  configapiCreateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ configID: t.String() }) }),
  }),
  configapiCreateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiCreateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiShowParams: t.Object({ configID: t.String({ pattern: '^.*$', default: '' }) }),
  configapiShowQuery: t.Object({ showPassword: t.Optional(t.Boolean({ default: false })) }),
  configapiShowHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  configapiShowResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Object({})) }),
  }),
  configapiShowResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  configapiShowResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  configapiShowResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  configapiModifyParams: t.Object({ configID: t.String({ pattern: '^.*$', default: '' }) }),
  configapiModifyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  configapiModifyBody: t.Object({
    configData: t.Record(t.String(), t.Object({}), { description: 'New config' }),
  }),
  configapiModifyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Object({})) }),
  }),
  configapiModifyResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiModifyResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiModifyResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiModifyResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiDeleteParams: t.Object({ configID: t.String({ pattern: '^.*$', default: '' }) }),
  configapiDeleteHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  configapiDeleteResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiDeleteResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiDeleteResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiDeleteResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiTestConfigurationParams: t.Object({
    configID: t.String({ pattern: '^.*$', default: '' }),
  }),
  configapiTestConfigurationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  configapiTestConfigurationResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ success: t.Boolean(), message: t.String() }),
    }),
  }),
  configapiTestConfigurationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiTestConfigurationResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiTestConfigurationResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiCopyConfigurationParams: t.Object({
    configID: t.String({ pattern: '^.*$', default: '' }),
  }),
  configapiCopyConfigurationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  configapiCopyConfigurationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ configID: t.String() }) }),
  }),
  configapiCopyConfigurationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiCopyConfigurationResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  configapiCopyConfigurationResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  wizardActionParams: t.Object({ configID: t.String(), wizardAction: t.String() }),
  wizardActionHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  wizardActionBody: t.Object({
    loginName: t.Optional(
      t.Union([
        t.String({ description: 'Login name to test for testLoginName action', default: null }),
        t.Null(),
      ]),
    ),
  }),
  wizardActionResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        changes: t.Record(
          t.String(),
          t.Union([
            t.Integer({ format: 'int64', maximum: 9007199254740991 }),
            t.String(),
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
            t.Array(t.String()),
          ]),
        ),
        options: t.Optional(t.Record(t.String(), t.Array(t.String()))),
      }),
    }),
  }),
  wizardActionResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  wizardActionResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  wizardClearMappingsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  wizardClearMappingsBody: t.Object({
    subject: t.UnionEnum(['user', 'group'], {
      description: 'Whether to clear group or user mappings',
      default: undefined,
    }),
  }),
  wizardClearMappingsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  wizardClearMappingsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  wizardClearMappingsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
