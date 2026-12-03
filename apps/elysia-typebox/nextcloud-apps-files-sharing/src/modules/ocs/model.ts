import { t, type UnwrapSchema } from 'elysia'
import {
  DeletedShareSchema,
  OCSMetaSchema,
  RemoteShareSchema,
  ShareSchema,
  ShareesRecommendedResultSchema,
  ShareesSearchResultSchema,
} from '../../components/schemas'

export const OcsModel = {
  shareapiGetSharesQuery: t.Object({
    shared_with_me: t.Optional(t.String({ default: 'false' })),
    reshares: t.Optional(t.String({ default: 'false' })),
    subfiles: t.Optional(t.String({ default: 'false' })),
    path: t.Optional(t.String({ default: '' })),
    include_tags: t.Optional(t.String({ default: 'false' })),
  }),
  shareapiGetSharesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiGetSharesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ShareSchema) }),
  }),
  shareapiGetSharesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiGetSharesResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiCreateShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiCreateShareBody: t.Object({
    path: t.Optional(
      t.Union([t.String({ description: 'Path of the share', default: null }), t.Null()]),
    ),
    permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Permissions for the share',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    shareType: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Type of the share',
        default: -1,
      }),
    ),
    shareWith: t.Optional(
      t.Union([
        t.String({ description: 'The entity this should be shared with', default: null }),
        t.Null(),
      ]),
    ),
    publicUpload: t.Optional(
      t.Union([
        t.UnionEnum(['true', 'false'], {
          description: 'If public uploading is allowed (deprecated)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    password: t.Optional(t.String({ description: 'Password for the share', default: '' })),
    sendPasswordByTalk: t.Optional(
      t.Union([
        t.String({ description: 'Send the password for the share over Talk', default: null }),
        t.Null(),
      ]),
    ),
    expireDate: t.Optional(
      t.Union([
        t.String({
          description:
            "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
          default: null,
        }),
        t.Null(),
      ]),
    ),
    note: t.Optional(t.String({ description: 'Note for the share', default: '' })),
    label: t.Optional(
      t.String({ description: 'Label for the share (only used in link and email)', default: '' }),
    ),
    attributes: t.Optional(
      t.Union([
        t.String({ description: 'Additional attributes for the share', default: null }),
        t.Null(),
      ]),
    ),
    sendMail: t.Optional(
      t.Union([
        t.UnionEnum(['false', 'true'], {
          description: 'Send a mail to the recipient',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  shareapiCreateShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  shareapiCreateShareResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiCreateShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiCreateShareResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiCreateShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiGetInheritedSharesQuery: t.Object({ path: t.String() }),
  shareapiGetInheritedSharesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiGetInheritedSharesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ShareSchema) }),
  }),
  shareapiGetInheritedSharesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiGetInheritedSharesResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiPendingSharesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiPendingSharesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ShareSchema) }),
  }),
  shareapiPendingSharesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiGetShareParams: t.Object({ id: t.String() }),
  shareapiGetShareQuery: t.Object({ include_tags: t.Optional(t.Boolean({ default: false })) }),
  shareapiGetShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiGetShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ShareSchema) }),
  }),
  shareapiGetShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiGetShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiUpdateShareParams: t.Object({ id: t.String() }),
  shareapiUpdateShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiUpdateShareBody: t.Object({
    permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'New permissions',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    password: t.Optional(
      t.Union([t.String({ description: 'New password', default: null }), t.Null()]),
    ),
    sendPasswordByTalk: t.Optional(
      t.Union([
        t.String({
          description: 'New condition if the password should be send over Talk',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    publicUpload: t.Optional(
      t.Union([
        t.String({ description: 'New condition if public uploading is allowed', default: null }),
        t.Null(),
      ]),
    ),
    expireDate: t.Optional(
      t.Union([t.String({ description: 'New expiry date', default: null }), t.Null()]),
    ),
    note: t.Optional(t.Union([t.String({ description: 'New note', default: null }), t.Null()])),
    label: t.Optional(t.Union([t.String({ description: 'New label', default: null }), t.Null()])),
    hideDownload: t.Optional(
      t.Union([
        t.String({ description: 'New condition if the download should be hidden', default: null }),
        t.Null(),
      ]),
    ),
    attributes: t.Optional(
      t.Union([t.String({ description: 'New additional attributes', default: null }), t.Null()]),
    ),
    sendMail: t.Optional(
      t.Union([
        t.String({
          description:
            'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    token: t.Optional(t.Union([t.String({ description: 'New token', default: null }), t.Null()])),
  }),
  shareapiUpdateShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareSchema }),
  }),
  shareapiUpdateShareResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiUpdateShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiUpdateShareResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiUpdateShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiDeleteShareParams: t.Object({ id: t.String() }),
  shareapiDeleteShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiDeleteShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiDeleteShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiDeleteShareResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiDeleteShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiSendShareEmailParams: t.Object({ id: t.String() }),
  shareapiSendShareEmailHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiSendShareEmailBody: t.Object({
    password: t.Optional(
      t.String({
        description: 'the password to check against. Necessary for password protected shares.',
        default: '',
      }),
    ),
  }),
  shareapiSendShareEmailResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiSendShareEmailResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiSendShareEmailResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiSendShareEmailResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiSendShareEmailResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiAcceptShareParams: t.Object({ id: t.String() }),
  shareapiAcceptShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiAcceptShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiAcceptShareResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiAcceptShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareapiAcceptShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  deletedShareapiIndexHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  deletedShareapiIndexResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(DeletedShareSchema) }),
  }),
  deletedShareapiIndexResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  deletedShareapiUndeleteParams: t.Object({ id: t.String() }),
  deletedShareapiUndeleteHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  deletedShareapiUndeleteResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  deletedShareapiUndeleteResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  deletedShareapiUndeleteResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareesapiSearchQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    itemType: t.Optional(t.Union([t.String({ default: null }), t.Null()])),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    perPage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 200 })),
    shareType: t.Optional(
      t.Union([
        t.Union(
          [
            t.Integer({ format: 'int64', maximum: 9007199254740991 }),
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          ],
          { default: null },
        ),
        t.Null(),
      ]),
    ),
    lookup: t.Optional(t.Boolean({ default: false })),
  }),
  shareesapiSearchHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareesapiSearchResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }),
  }),
  shareesapiSearchResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareesapiSearchResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  shareesapiFindRecommendedQuery: t.Object({
    itemType: t.String(),
    shareType: t.Optional(
      t.Union([
        t.Union(
          [
            t.Integer({ format: 'int64', maximum: 9007199254740991 }),
            t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          ],
          { default: null },
        ),
        t.Null(),
      ]),
    ),
  }),
  shareesapiFindRecommendedHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareesapiFindRecommendedResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }),
  }),
  shareesapiFindRecommendedResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteGetSharesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  remoteGetSharesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RemoteShareSchema) }),
  }),
  remoteGetSharesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteGetOpenSharesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  remoteGetOpenSharesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RemoteShareSchema) }),
  }),
  remoteGetOpenSharesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteAcceptShareParams: t.Object({ id: t.String() }),
  remoteAcceptShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  remoteAcceptShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteAcceptShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteAcceptShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteDeclineShareParams: t.Object({ id: t.String() }),
  remoteDeclineShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  remoteDeclineShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteDeclineShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteDeclineShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteGetShareParams: t.Object({ id: t.String() }),
  remoteGetShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  remoteGetShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RemoteShareSchema }),
  }),
  remoteGetShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteGetShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  remoteUnshareParams: t.Object({ id: t.String() }),
  remoteUnshareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  remoteUnshareResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  remoteUnshareResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  remoteUnshareResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  remoteUnshareResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  shareapiGenerateTokenHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  shareapiGenerateTokenResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ token: t.String() }) }),
  }),
  shareapiGenerateTokenResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
