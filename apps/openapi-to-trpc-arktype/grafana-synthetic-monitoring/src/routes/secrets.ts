import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  DecryptedSecretSchema,
  SecretSchema,
  SecretWithMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .output(type({ secrets: type(SecretWithMetadataSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(SecretSchema)
    .output(SecretWithMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsFindByLabels: t.procedure
    .output(type({ secrets: type(SecretWithMetadataSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SecretWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretsId: t.procedure
    .input(type({ id: 'string', body: SecretSchema }))
    .output(SecretWithMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsId: t.procedure
    .input(type({ id: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsIdDecrypt: t.procedure
    .input(type({ id: 'string' }))
    .output(DecryptedSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
