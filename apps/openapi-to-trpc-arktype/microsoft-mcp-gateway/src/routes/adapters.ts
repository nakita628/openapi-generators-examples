import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AdapterSchema } from '../components'

const t = initTRPC.create()

export const adaptersRouter = t.router({
  getAdapters: t.procedure.output(type(AdapterSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdapters: t.procedure
    .input(
      type({
        name: 'string',
        imageName: 'string',
        imageVersion: 'string',
        'description?': 'string',
      }),
    )
    .output(AdapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersName: t.procedure
    .input(type({ name: 'string' }))
    .output(AdapterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdaptersName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'string',
        'imageName?': 'string',
        'imageVersion?': 'string',
        'environmentVariables?': type({}),
        'replicaCount?': 'number.integer',
        'protocol?': 'string',
        'connectionType?': 'string',
        'description?': 'string',
        'createdBy?': 'string',
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'lastUpdatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(AdapterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdaptersName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdaptersNameStatus: t.procedure
    .input(type({ name: 'string' }))
    .output(
      type({
        'readyReplicas?': 'number.integer',
        'updatedReplicas?': 'number.integer',
        'availableReplicas?': 'number.integer',
        'image?': 'string',
        'replicaStatus?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersNameLogs: t.procedure.input(type({ name: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdaptersNameMcp: t.procedure
    .input(
      type({
        name: 'string',
        jsonrpc: "'2.0'",
        id: 'number.integer | string',
        method: 'string',
        params: type({
          _meta: type({
            'io.modelcontextprotocol/protocolVersion': "'2026-07-28'",
            'io.modelcontextprotocol/clientCapabilities': type({}),
            'io.modelcontextprotocol/clientInfo?': type({}).describe(
              'Optional self-reported implementation metadata, not authenticated identity.',
            ),
          }),
          '+': 'delete',
        }),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
