import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatenewdocumentSchema,
  GetdataentityfieldsSchema,
  GetversionSchema,
  ListdataentitySchema,
  ListversionSchema,
  PutscoresRequestSchema,
  PutversionSchema,
  UsingfiltersSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiDataentities: t.procedure.output(type(ListdataentitySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDataentitiesAcronym: t.procedure
    .input(type({ acronym: 'string' }))
    .output(GetdataentityfieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocuments: t.procedure
    .input(type({ acronym: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocuments: t.procedure
    .input(type({ acronym: 'string', body: type({}) }))
    .output(CreatenewdocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocuments: t.procedure
    .input(type({ acronym: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsId: t.procedure
    .input(type({ acronym: 'string', id: 'string' }))
    .output(UsingfiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsId: t.procedure
    .input(type({ acronym: 'string', id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsId: t.procedure
    .input(type({ acronym: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocumentsId: t.procedure
    .input(type({ acronym: 'string', id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdClusters: t.procedure
    .input(type({ acronym: 'string', id: 'string', body: 'unknown[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScore: t.procedure
    .input(
      type({
        acronym: 'string',
        id: 'string',
        body: type(PutscoresRequestSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(
      type({
        acronym: 'string',
        id: 'string',
        'field-name': 'string',
        key: 'string',
        point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        until: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(type({ acronym: 'string', id: 'string', 'field-name': 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersions: t.procedure
    .input(type({ acronym: 'string', id: 'string' }))
    .output(type(ListversionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(type({ acronym: 'string', id: 'string', versionId: 'string' }))
    .output(GetversionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(type({ acronym: 'string', id: 'string', versionId: 'string' }))
    .output(PutversionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdFieldAttachments: t.procedure
    .input(type({ acronym: 'string', id: 'string', field: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName: t.procedure
    .input(type({ acronym: 'string', id: 'string', field: 'string', 'file-name': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymScroll: t.procedure.input(type({ acronym: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDataentitiesAcronymSearch: t.procedure
    .input(
      type({
        acronym: 'string',
        '_fields?': 'string',
        '_where?': 'string',
        '_schema?': 'string',
        '_keyword?': 'string',
        '_sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
