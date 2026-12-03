import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClientCertificateSchema,
  ClientCertificatesSchema,
  PatchOperationSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const clientcertificatesRouter = t.router({
  getClientcertificatesClientcertificateId: t.procedure
    .input(type({ clientcertificate_id: 'string' }))
    .output(ClientCertificateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClientcertificatesClientcertificateId: t.procedure
    .input(type({ clientcertificate_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientcertificatesClientcertificateId: t.procedure
    .input(
      type({
        clientcertificate_id: 'string',
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(ClientCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientcertificates: t.procedure
    .input(type({ 'position?': 'string', 'limit?': 'number.integer' }))
    .output(ClientCertificatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientcertificates: t.procedure
    .input(
      type({
        'description?': type('string').describe('The description of the ClientCertificate.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(ClientCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
