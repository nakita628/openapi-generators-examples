import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnnotationRequestSchema } from '../components'

const t = initTRPC.create()

export const annotationsRouter = t.router({
  postAnnotations: t.procedure.input(AnnotationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnnotationsAccIdRgdId: t.procedure
    .input(type({ rgdId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdIncludeChildren: t.procedure
    .input(type({ accId: 'string', includeChildren: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(
      type({
        accId: 'string',
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        includeChildren: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsCountAccIdSpeciesTypeKeyIncludeChildrenObjectType: t.procedure
    .input(
      type({
        accId: 'string',
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        includeChildren: 'boolean',
        objectType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsReferenceRefRgdId: t.procedure
    .input(type({ refRgdId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsRgdIdRgdId: t.procedure
    .input(type({ rgdId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsRgdIdRgdIdOntologyPrefix: t.procedure
    .input(
      type({
        rgdId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        ontologyPrefix: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdRgdId: t.procedure
    .input(
      type({
        accId: 'string',
        rgdId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationsAccIdSpeciesTypeKeyIncludeChildren: t.procedure
    .input(
      type({
        accId: 'string',
        speciesTypeKey: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        includeChildren: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
