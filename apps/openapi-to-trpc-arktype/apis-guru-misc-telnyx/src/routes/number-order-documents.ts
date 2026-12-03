import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateNumberOrderDocumentRequestSchema,
  NumberOrderDocumentSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberOrderDocumentsRouter = t.router({
  getNumberOrderDocuments: t.procedure
    .input(
      type({
        'filter[requirement_id]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(
      type({ 'data?': type(NumberOrderDocumentSchema).array(), 'meta?': PaginationMetaSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberOrderDocuments: t.procedure
    .input(CreateNumberOrderDocumentRequestSchema)
    .output(type({ 'data?': NumberOrderDocumentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrderDocumentsNumberOrderDocumentId: t.procedure
    .input(type({ number_order_document_id: 'string' }))
    .output(type({ 'data?': NumberOrderDocumentSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrderDocumentsNumberOrderDocumentId: t.procedure
    .input(
      type({
        number_order_document_id: 'string',
        'created_at?': type('string').describe(
          'An ISO 8901 datetime string denoting when the number order document was uploaded.',
        ),
        'customer_reference?': type('string').describe(
          'A customer reference string for customer look ups.',
        ),
        'file_id?': type('string').describe(
          'The id of the file to associate as a number order document.',
        ),
        'id?': 'string.uuid',
        'record_type?': 'string',
        'requirement_type?': "'address_proof' | 'identification' | 'reg_form'",
        'requirements_id?': type('string').describe('Unique id for a requirement.'),
      }),
    )
    .output(type({ 'data?': NumberOrderDocumentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
