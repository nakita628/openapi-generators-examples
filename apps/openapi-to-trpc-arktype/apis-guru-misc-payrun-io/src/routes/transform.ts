import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TransformDefinitionSchema } from '../components'

const t = initTRPC.create()

export const TransformRouter = t.router({
  getTransformTransformDefinitionId: t.procedure
    .input(type({ TransformDefinitionId: 'string' }))
    .output(TransformDefinitionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformDefinitionId: t.procedure
    .input(
      type({
        TransformDefinitionId: 'string',
        'TransformDefinition?': type({
          'Active?': type('boolean').describe("The transform definitions' active"),
          'ContentType?': type('string').describe("The transform definitions' content type"),
          'Definition?': type('string').describe("The transform definitions' definition"),
          'DefinitionType?': type('string').describe("The transform definitions' definition type"),
          'Readonly?': type('boolean').describe("The transform definitions' readonly"),
          'SupportedReports?': type('string').describe(
            "The transform definitions' supported reports",
          ),
          'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The transform definitions' tax year",
          ),
          'Title?': type('string').describe("The transform definitions' title"),
          'Version?': type('string').describe("The transform definitions' version"),
        }),
      }),
    )
    .output(TransformDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformDefinitionId: t.procedure
    .input(type({ TransformDefinitionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
