import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  ocsAuthapiGetSharedSecretLegacyQuery: t.Object({ url: t.String(), token: t.String() }),
  ocsAuthapiGetSharedSecretLegacyHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsAuthapiGetSharedSecretLegacyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ sharedSecret: t.String() }) }),
  }),
  ocsAuthapiGetSharedSecretLegacyResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsAuthapiRequestSharedSecretLegacyHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsAuthapiRequestSharedSecretLegacyBody: t.Object({
    url: t.String({ description: 'URL of the server' }),
    token: t.String({ description: 'Token of the server' }),
  }),
  ocsAuthapiRequestSharedSecretLegacyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsAuthapiRequestSharedSecretLegacyResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsAuthapiGetSharedSecretQuery: t.Object({ url: t.String(), token: t.String() }),
  ocsAuthapiGetSharedSecretHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  ocsAuthapiGetSharedSecretResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ sharedSecret: t.String() }) }),
  }),
  ocsAuthapiGetSharedSecretResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsAuthapiRequestSharedSecretHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  ocsAuthapiRequestSharedSecretBody: t.Object({
    url: t.String({ description: 'URL of the server' }),
    token: t.String({ description: 'Token of the server' }),
  }),
  ocsAuthapiRequestSharedSecretResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  ocsAuthapiRequestSharedSecretResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsGetServersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  settingsGetServersResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Array(
        t.Object({
          id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          status: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          url: t.String(),
        }),
      ),
    }),
  }),
  settingsGetServersResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsGetServersResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsAddServerHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  settingsAddServerBody: t.Object({
    url: t.String({ description: 'The URL of the server to add' }),
  }),
  settingsAddServerResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        message: t.String(),
        url: t.String(),
      }),
    }),
  }),
  settingsAddServerResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsAddServerResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsAddServerResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  settingsAddServerResponse409: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  settingsRemoveServerParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  settingsRemoveServerHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  settingsRemoveServerResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
    }),
  }),
  settingsRemoveServerResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsRemoveServerResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsRemoveServerResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
