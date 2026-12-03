import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminCreateCorpusRequestSchema,
  AdminCreateCorpusResponseSchema,
  AdminDeleteCorpusRequestSchema,
  AdminDeleteCorpusResponseSchema,
  AdminListCorporaRequestSchema,
  AdminListCorporaResponseSchema,
  AdminResetCorpusRequestSchema,
  AdminResetCorpusResponseSchema,
  GooglerpcStatusSchema,
  ServingBatchQueryRequestSchema,
  ServingBatchQueryResponseSchema,
  ServingResponseSetSchema,
  VectaraDeleteDocumentRequestSchema,
  VectaraDeleteDocumentResponseSchema,
  VectaraIndexDocumentRequestSchema,
  VectaraIndexDocumentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CreateCorpus: t.procedure
    .input(AdminCreateCorpusRequestSchema)
    .output(AdminCreateCorpusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeleteCorpus: t.procedure
    .input(AdminDeleteCorpusRequestSchema)
    .output(AdminDeleteCorpusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeleteDoc: t.procedure
    .input(VectaraDeleteDocumentRequestSchema)
    .output(VectaraDeleteDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Index: t.procedure
    .input(VectaraIndexDocumentRequestSchema)
    .output(VectaraIndexDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ListCorpora: t.procedure
    .input(AdminListCorporaRequestSchema)
    .output(AdminListCorporaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Query: t.procedure
    .input(ServingBatchQueryRequestSchema)
    .output(ServingBatchQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResetCorpus: t.procedure
    .input(AdminResetCorpusRequestSchema)
    .output(AdminResetCorpusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StreamQuery: t.procedure
    .input(ServingBatchQueryRequestSchema)
    .output(type({ 'error?': GooglerpcStatusSchema, 'result?': ServingResponseSetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Upload: t.procedure
    .input(type({ c: 'number.integer', o: 'number.integer', 'd?': 'boolean' }))
    .output(
      type({
        'response?': type({
          'quotaConsumed?': type({
            'numChars?': type('string').describe(
              'The number of characters Vectara indexed from the file uploaded.',
            ),
            'numMetadataChars?': type('string').describe(
              'The number of metadata characters Vectara indexed from the file uploaded.',
            ),
          }),
          'status?': type({}),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
