import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TripSchema, WarningsSchema } from '../components'

const t = initTRPC.create()

export const travelRouter = t.router({
  postTravelTripParser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metaData: Schema.optionalKey(
            Schema.Struct({
              documentType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of the document in the payload defined by the "grammarOwner"',
                  jsonSchemaExamples: ['pdf, xml, json, jpg'],
                }),
              ),
              encoding: Schema.optionalKey(
                Schema.Literals(['BASE_64', 'BASE_64_URL']).annotate({
                  description: 'Example: BASE_64',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Document name: name of the document in the payload (namespace, see domain)',
                }),
              ),
            }).annotate({
              description:
                'Meta data associated to payload inside document envelope, helping to read/understand the DocumentEnvelope payload.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This contains the payload of the document. It can either be raw data or encoded data in b6se4. see details in metaData block.',
            }),
          ),
        }).annotate({
          description:
            'Data model to convey any kind of document, any format with associated meta data to help the identification and the decoding.',
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: TripSchema,
          warnings: Schema.optionalKey(Schema.Array(WarningsSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
