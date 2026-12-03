import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptySchema,
  ImportSshPublicKeyResponseSchema,
  LoginProfileSchema,
  SshPublicKeySchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  getV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(SshPublicKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'expirationTimeUsec?': type('string').describe(
          'An expiration time in microseconds since epoch.',
        ),
        'fingerprint?': type('string').describe(
          'Output only. The SHA-256 fingerprint of the SSH public key.',
        ),
      }),
    )
    .output(SshPublicKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1betaNameLoginProfile: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'projectId?': 'string',
        'systemId?': 'string',
        'view?': "'LOGIN_PROFILE_VIEW_UNSPECIFIED' | 'BASIC' | 'SECURITY_KEY'",
      }),
    )
    .output(LoginProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentSshPublicKeys: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'expirationTimeUsec?': type('string').describe(
          'An expiration time in microseconds since epoch.',
        ),
        'fingerprint?': type('string').describe(
          'Output only. The SHA-256 fingerprint of the SSH public key.',
        ),
        'name?': type('string').describe('Output only. The canonical resource name.'),
      }),
    )
    .output(SshPublicKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1betaParentImportSshPublicKey: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'projectId?': 'string',
        'view?': "'LOGIN_PROFILE_VIEW_UNSPECIFIED' | 'BASIC' | 'SECURITY_KEY'",
        'expirationTimeUsec?': type('string').describe(
          'An expiration time in microseconds since epoch.',
        ),
        'fingerprint?': type('string').describe(
          'Output only. The SHA-256 fingerprint of the SSH public key.',
        ),
        'name?': type('string').describe('Output only. The canonical resource name.'),
      }),
    )
    .output(ImportSshPublicKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
