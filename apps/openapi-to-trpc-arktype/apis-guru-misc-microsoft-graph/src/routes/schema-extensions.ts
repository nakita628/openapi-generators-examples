import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphSchemaExtensionCollectionResponseSchema,
  MicrosoftGraphSchemaExtensionSchema,
} from '../components'

const t = initTRPC.create()

export const schemaExtensionsRouter = t.router({
  getSchemaExtensions: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'owner' | 'owner desc' | 'properties' | 'properties desc' | 'status' | 'status desc' | 'targetTypes' | 'targetTypes desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'description' | 'owner' | 'properties' | 'status' | 'targetTypes'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSchemaExtensionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSchemaExtensions: t.procedure
    .input(MicrosoftGraphSchemaExtensionSchema)
    .output(MicrosoftGraphSchemaExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaExtensionsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchemaExtensionsSchemaExtensionId: t.procedure
    .input(
      type({
        'schemaExtension-id': 'string',
        '$select?': type("'id' | 'description' | 'owner' | 'properties' | 'status' | 'targetTypes'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphSchemaExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSchemaExtensionsSchemaExtensionId: t.procedure
    .input(type({ 'schemaExtension-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSchemaExtensionsSchemaExtensionId: t.procedure
    .input(type({ 'schemaExtension-id': 'string', body: MicrosoftGraphSchemaExtensionSchema }))
    .output(MicrosoftGraphSchemaExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
