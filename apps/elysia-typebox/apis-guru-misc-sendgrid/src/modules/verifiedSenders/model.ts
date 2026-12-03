import { t, type UnwrapSchema } from 'elysia'
import { VerifiedSenderResponseSchemaSchema } from '../../components/schemas'

export const VerifiedSendersModel = {
  GET_verified_sendersQuery: t.Object({
    limit: t.Optional(t.Number()),
    lastSeenID: t.Optional(t.Number()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GET_verified_sendersResponse200: t.Object({
    results: t.Optional(t.Array(VerifiedSenderResponseSchemaSchema)),
  }),
  GET_verified_sendersResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POST_verified_sendersResponse400: t.Object({
    errors: t.Array(
      t.Object({ error_id: t.String(), field: t.Optional(t.String()), message: t.String() }),
    ),
  }),
  POST_verified_sendersResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETVerifiedSendersDomainsResponse200: t.Object({
    results: t.Object({ hard_failures: t.Array(t.String()), soft_failures: t.Array(t.String()) }),
  }),
  GETVerifiedSendersDomainsResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTVerifiedSendersResendIdParams: t.Object({ id: t.String() }),
  POSTVerifiedSendersResendIdResponse204: t.Object({}),
  POSTVerifiedSendersResendIdResponse400: t.Object({
    errors: t.Array(t.Object({ error_id: t.String(), message: t.String() })),
  }),
  POSTVerifiedSendersResendIdResponse404: t.Object({
    errors: t.Array(t.Object({ error_id: t.String(), message: t.String() })),
  }),
  POSTVerifiedSendersResendIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETVerifiedSendersStepsCompletedResponse200: t.Object({
    results: t.Optional(
      t.Object({
        domain_verified: t.Optional(t.Boolean()),
        sender_verified: t.Optional(t.Boolean()),
      }),
    ),
  }),
  GETVerifiedSendersStepsCompletedResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETVerifiedSendersVerifyTokenParams: t.Object({ token: t.String() }),
  GETVerifiedSendersVerifyTokenResponse404: t.Object({
    errors: t.Array(t.Object({ error_id: t.String(), message: t.String() })),
  }),
  GETVerifiedSendersVerifyTokenResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  DELETEVerifiedSendersIdParams: t.Object({ id: t.String() }),
  DELETEVerifiedSendersIdResponse204: t.Object({}),
  DELETEVerifiedSendersIdResponse403: t.Object({
    errors: t.Optional(t.Array(t.Object({ error_id: t.String(), message: t.String() }))),
  }),
  DELETEVerifiedSendersIdResponse404: t.Object({
    errors: t.Array(t.Object({ error_id: t.String(), message: t.String() })),
  }),
  DELETEVerifiedSendersIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  PATCHVerifiedSendersIdParams: t.Object({ id: t.String() }),
  PATCHVerifiedSendersIdResponse400: t.Object({
    errors: t.Array(
      t.Object({ error_id: t.String(), field: t.Optional(t.String()), message: t.String() }),
    ),
  }),
  PATCHVerifiedSendersIdResponse403: t.Object({
    errors: t.Array(t.Object({ error_id: t.String(), message: t.String() })),
  }),
  PATCHVerifiedSendersIdResponse404: t.Object({
    errors: t.Array(t.Object({ error_id: t.String(), message: t.String() })),
  }),
  PATCHVerifiedSendersIdResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
} as const

export type VerifiedSendersModel = {
  [k in keyof typeof VerifiedSendersModel]: UnwrapSchema<(typeof VerifiedSendersModel)[k]>
}
