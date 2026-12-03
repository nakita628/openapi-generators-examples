import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TripSchema, WarningsSchema } from '../components'

const t = initTRPC.create()

export const travelRouter = t.router({
  postTravelTripParser: t.procedure
    .input(
      type({
        'metaData?': type({
          'documentType?': type('string').describe(
            'Type of the document in the payload defined by the "grammarOwner"',
          ),
          'encoding?': type("'BASE_64' | 'BASE_64_URL'").describe('Example: BASE_64'),
          'name?': type('string').describe(
            'Document name: name of the document in the payload (namespace, see domain)',
          ),
        }).describe(
          'Meta data associated to payload inside document envelope, helping to read/understand the DocumentEnvelope payload.',
        ),
        'payload?': type('string').describe(
          'This contains the payload of the document. It can either be raw data or encoded data in b6se4. see details in metaData block.',
        ),
      }).describe(
        'Data model to convey any kind of document, any format with associated meta data to help the identification and the decoding.',
      ),
    )
    .output(type({ data: TripSchema, 'warnings?': type(WarningsSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
