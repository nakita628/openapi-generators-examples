import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonLdContextSchema } from '../components'

const t = initTRPC.create()

export const glossaryRouter = t.router({
  getGlossary: t.procedure
    .output(
      type({
        '@context?': JsonLdContextSchema,
        'glossary?': type(
          type({
            'term?': type('string').describe('The term being defined'),
            'definition?': type('string').describe('A definition for the term'),
          }),
        )
          .array()
          .describe('A list of glossary terms'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
