import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ExtensionSchemaSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const extensionSchemasRouter = t.router({
  getExtensionSchemas: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer', 'total?': 'boolean' }))
    .output(
      type(PaginationSchema).and(type({ extension_schemas: type(ExtensionSchemaSchema).array() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExtensionSchemasId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ extension_schema: ExtensionSchemaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
