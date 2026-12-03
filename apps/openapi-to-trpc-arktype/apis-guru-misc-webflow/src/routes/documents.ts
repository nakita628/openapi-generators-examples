import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentSchema,
  DocumentsSchema,
  EmptySchema,
  GroundTruthListSchema,
  PostDocumentsSchema,
} from '../components'

const t = initTRPC.create()

export const documentsRouter = t.router({
  getDocuments: t.procedure
    .input(
      type({
        'datasetId?': 'string',
        'nextToken?': 'string',
        'order?': 'string',
        'documentId?': 'string',
        'consentId?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
      }),
    )
    .output(DocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocuments: t.procedure
    .input(PostDocumentsSchema)
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocuments: t.procedure
    .input(
      type({
        'consentId?': 'string',
        'datasetId?': 'string',
        'nextToken?': 'string',
        'maxResults?': 'string',
      }),
    )
    .output(DocumentsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocuments: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentsDocumentId: t.procedure
    .input(type({ documentId: 'string' }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDocumentsDocumentId: t.procedure
    .input(type({ documentId: 'string' }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDocumentsDocumentId: t.procedure
    .input(type({ documentId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDocumentsDocumentId: t.procedure
    .input(
      type({
        documentId: 'string',
        'datasetId?': type('string').and(/^las:dataset:[a-f0-9]{32}$/),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'groundTruth?': type(
          type(
            type({
              label: type('string')
                .and(/^[0-9A-Za-z-_]+$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
                ),
              value: type(
                type(
                  type(
                    type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                        ),
                    ).or('null'),
                  ).or('boolean | null'),
                ).or('number | null'),
              ).or(type(GroundTruthListSchema).or('null')),
              '+': 'reject',
            }),
          ).array(),
        ).or('null'),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'retentionInDays?': 'number.integer >= 1',
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
