import { t, type UnwrapSchema } from 'elysia'

export const SignatureRequestModel = {
  signatureRequestCancelParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestEditParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestEditEmbeddedParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestEditEmbeddedWithTemplateParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestEditWithTemplateParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestFilesParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestFilesQuery: t.Object({
    file_type: t.Optional(t.UnionEnum(['pdf', 'zip'], { default: 'pdf' })),
  }),
  signatureRequestFilesAsDataUriParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestFilesAsFileUrlParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestFilesAsFileUrlQuery: t.Object({
    force_download: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  signatureRequestGetParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestListQuery: t.Object({
    account_id: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    query: t.Optional(t.String()),
  }),
  signatureRequestReleaseHoldParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestRemindParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestRemoveParams: t.Object({ signature_request_id: t.String() }),
  signatureRequestUpdateParams: t.Object({ signature_request_id: t.String() }),
} as const

export type SignatureRequestModel = {
  [k in keyof typeof SignatureRequestModel]: UnwrapSchema<(typeof SignatureRequestModel)[k]>
}
