import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateSchemaSchema,
  ListSchemasResponseSchema,
  SchemaInfoSchema,
  SecurablePropertiesMapSchema,
} from '../components'

const t = initTRPC.create()

export const schemasRouter = t.router({
  getSchemas: t.procedure
    .input(
      type({
        catalog_name: 'string',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 1000',
        'page_token?': 'string',
        'include_browse?': 'boolean',
      }),
    )
    .output(ListSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemas: t.procedure
    .input(CreateSchemaSchema)
    .output(SchemaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemasFullName: t.procedure
    .input(type({ full_name: 'string', 'include_browse?': 'boolean' }))
    .output(SchemaInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemasFullName: t.procedure
    .input(type({ full_name: 'string', 'force?': 'boolean' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemasFullName: t.procedure
    .input(
      type({
        full_name: 'string',
        'owner?': type('string').describe(
          'Username of the new owner. The user must already exist.',
        ),
        'comment?': type('string').describe('User-provided free-form text description.'),
        'properties?': SecurablePropertiesMapSchema,
        'new_name?': type('string').describe('New name for the schema.'),
      }),
    )
    .output(SchemaInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
