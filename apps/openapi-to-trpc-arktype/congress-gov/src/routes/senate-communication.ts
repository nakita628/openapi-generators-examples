import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SenateCommunicationTypeNumberSchema, SenateCommunicationsSchema } from '../components'

const t = initTRPC.create()

export const senateCommunicationRouter = t.router({
  getSenateCommunication: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(SenateCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSenateCommunicationCongress: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(SenateCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSenateCommunicationCongressCommunicationType: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        communicationType: "'ec' | 'pm' | 'pom'",
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(SenateCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSenateCommunicationCongressCommunicationTypeCommunicationNumber: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        communicationType: "'ec' | 'pm' | 'pom'",
        communicationNumber: 'number.integer',
        'format?': "'xml' | 'json'",
      }),
    )
    .output(SenateCommunicationTypeNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
