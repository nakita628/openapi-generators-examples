import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema,
  MicrosoftGraphOAuth2PermissionGrantSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2PermissionGrantsRouter = t.router({
  getOauth2PermissionGrants: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'clientId' | 'clientId desc' | 'consentType' | 'consentType desc' | 'principalId' | 'principalId desc' | 'resourceId' | 'resourceId desc' | 'scope' | 'scope desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2PermissionGrants: t.procedure
    .input(MicrosoftGraphOAuth2PermissionGrantSchema)
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsMicrosoftGraphDelta: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$select?': type(
          "'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$orderby?': type(
          "'id' | 'id desc' | 'clientId' | 'clientId desc' | 'consentType' | 'consentType desc' | 'principalId' | 'principalId desc' | 'resourceId' | 'resourceId desc' | 'scope' | 'scope desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type(BaseDeltaFunctionResponseSchema).and(
        type({
          'value?': type(
            type(MicrosoftGraphOAuth2PermissionGrantSchema).or(type(type({})).or('null')),
          ).array(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      type({
        'oAuth2PermissionGrant-id': 'string',
        '$select?': type(
          "'id' | 'clientId' | 'consentType' | 'principalId' | 'resourceId' | 'scope'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(type({ 'oAuth2PermissionGrant-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOauth2PermissionGrantsOAuth2PermissionGrantId: t.procedure
    .input(
      type({
        'oAuth2PermissionGrant-id': 'string',
        body: MicrosoftGraphOAuth2PermissionGrantSchema,
      }),
    )
    .output(MicrosoftGraphOAuth2PermissionGrantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
