import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NewSecretSchema, SecretMetadataSchema, SecretSchema } from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(SecretSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecrets: t.procedure
    .input(NewSecretSchema)
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsSecretID: t.procedure
    .input(
      type({
        secretID: type('string').describe(
          'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        ),
      }),
    )
    .output(SecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsSecretID: t.procedure
    .input(
      type({
        secretID: type('string').describe(
          'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        ),
        value: type('string').describe(
          "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
        ),
        'metadata?': SecretMetadataSchema,
      }),
    )
    .output(SecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretsSecretID: t.procedure
    .input(
      type({
        secretID: type('string').describe(
          'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
