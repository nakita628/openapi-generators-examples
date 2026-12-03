import { t, type UnwrapSchema } from 'elysia'
import { DeclarativeFormSchema, OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  declarativeSettingsSetValueHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  declarativeSettingsSetValueBody: t.Object({
    app: t.String({ description: 'ID of the app' }),
    formId: t.String({ description: 'ID of the form' }),
    fieldId: t.String({ description: 'ID of the field' }),
    value: t.Object({}, { description: 'Value to be saved' }),
  }),
  declarativeSettingsSetValueResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  declarativeSettingsSetValueResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  declarativeSettingsSetValueResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  declarativeSettingsSetSensitiveValueHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  declarativeSettingsSetSensitiveValueBody: t.Object({
    app: t.String({ description: 'ID of the app' }),
    formId: t.String({ description: 'ID of the form' }),
    fieldId: t.String({ description: 'ID of the field' }),
    value: t.Object({}, { description: 'Value to be saved' }),
  }),
  declarativeSettingsSetSensitiveValueResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  declarativeSettingsSetSensitiveValueResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  declarativeSettingsSetSensitiveValueResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  declarativeSettingsGetFormsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  declarativeSettingsGetFormsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(DeclarativeFormSchema) }),
  }),
  declarativeSettingsGetFormsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
