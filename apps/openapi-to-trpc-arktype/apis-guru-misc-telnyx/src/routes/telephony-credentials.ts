import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginationMetaSchema,
  TelephonyCredentialCreateRequestSchema,
  TelephonyCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const telephonyCredentialsRouter = t.router({
  getTelephonyCredentials: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
        'filter[tag]?': 'string',
        'filter[name]?': 'string',
        'filter[status]?': 'string',
        'filter[resource_id]?': 'string',
        'filter[sip_username]?': 'string',
      }),
    )
    .output(
      type({ 'data?': type(TelephonyCredentialSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentials: t.procedure
    .input(TelephonyCredentialCreateRequestSchema)
    .output(type({ 'data?': TelephonyCredentialSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelephonyCredentialsTags: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({
        'data?': type(type({ 'amount?': 'number.integer', 'tag?': 'string' })).array(),
        'meta?': PaginationMetaSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelephonyCredentialsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TelephonyCredentialSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelephonyCredentialsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': TelephonyCredentialSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTelephonyCredentialsId: t.procedure
    .input(
      type({
        id: 'string',
        'connection_id?': type('string').describe(
          'Identifies the Credential Connection this credential is associated with.',
        ),
        'expires_at?': type('string').describe(
          'ISO-8601 formatted date indicating when the credential will expire.',
        ),
        'name?': 'string',
        'tag?': type('string').describe(
          'Tags a credential to filter for bulk operations. A single tag can hold at maximum 1000 credentials.',
        ),
      }),
    )
    .output(type({ 'data?': TelephonyCredentialSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentialsIdActionsAction: t.procedure
    .input(type({ id: 'string', action: "'activate' | 'deactivate'" }))
    .output(type({ 'data?': TelephonyCredentialSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelephonyCredentialsIdToken: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
