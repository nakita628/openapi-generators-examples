import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesRoutingSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
} from '../components'

const t = initTRPC.create()

export const mtermvectorsRouter = t.router({
  getMtermvectors: t.procedure
    .input(
      type({
        'ids?': type(TypesIdSchema).array(),
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'docs?': type(GlobalMtermvectorsOperationSchema)
          .array()
          .describe('An array of existing or artificial documents.'),
      }),
    )
    .output(type({ docs: type(GlobalMtermvectorsTermVectorsResultSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMtermvectors: t.procedure
    .input(
      type({
        'ids?': type(TypesIdSchema).array(),
        'fields?': TypesFieldsSchema,
        'field_statistics?': 'boolean',
        'offsets?': 'boolean',
        'payloads?': 'boolean',
        'positions?': 'boolean',
        'preference?': 'string',
        'realtime?': 'boolean',
        'routing?': TypesRoutingSchema,
        'term_statistics?': 'boolean',
        'version?': TypesVersionNumberSchema,
        'version_type?': TypesVersionTypeSchema,
        'docs?': type(GlobalMtermvectorsOperationSchema)
          .array()
          .describe('An array of existing or artificial documents.'),
      }),
    )
    .output(type({ docs: type(GlobalMtermvectorsTermVectorsResultSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
