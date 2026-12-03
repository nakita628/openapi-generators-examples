import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExtensionSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const extensionsRouter = t.router({
  getExtensions: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'boolean',
        'query?': 'string',
        'extension_object_id?': 'string',
        'extension_schema_id?': 'string',
        'include[]?': "'extension_objects' | 'extension_schemas'",
      }),
    )
    .output(type(PaginationSchema).and(type({ extensions: type(ExtensionSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExtensions: t.procedure
    .input(type({ extension: ExtensionSchema }))
    .output(type({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionsId: t.procedure
    .input(
      type({
        id: 'string',
        'include[]?': "'extension_schemas' | 'extension_objects' | 'temporarily_disabled'",
      }),
    )
    .output(type({ extension: ExtensionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putExtensionsId: t.procedure
    .input(type({ id: 'string', extension: ExtensionSchema }))
    .output(type({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExtensionsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postExtensionsIdEnable: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ extension: ExtensionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
