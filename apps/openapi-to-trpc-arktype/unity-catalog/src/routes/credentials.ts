import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AwsIamRoleRequestSchema,
  CreateCredentialRequestSchema,
  CredentialInfoSchema,
  CredentialPurposeSchema,
  ListCredentialsResponseSchema,
  S3CompatibleRequestSchema,
} from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentials: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        'page_token?': 'string',
        'purpose?': CredentialPurposeSchema,
      }),
    )
    .output(ListCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCredentials: t.procedure
    .input(CreateCredentialRequestSchema)
    .output(CredentialInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCredentialsName: t.procedure
    .input(type({ name: 'string' }))
    .output(CredentialInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCredentialsName: t.procedure
    .input(type({ name: 'string', 'force?': 'boolean' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCredentialsName: t.procedure
    .input(
      type({
        name: 'string',
        'comment?': type('string').describe('Comment associated with the credential.'),
        'owner?': type('string').describe(
          'Username of the new owner. The user must already exist.',
        ),
        'aws_iam_role?': AwsIamRoleRequestSchema,
        's3_compatible?': S3CompatibleRequestSchema,
        'new_name?': type('string').describe('New name for the credential.'),
      }),
    )
    .output(CredentialInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
