import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ToolDataSchema, ToolDefinitionSchema, ToolResourceSchema } from '../components'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getTools: t.procedure.output(type(ToolResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTools: t.procedure
    .input(ToolDataSchema)
    .output(ToolResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsName: t.procedure
    .input(type({ name: 'string' }))
    .output(ToolResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putToolsName: t.procedure
    .input(
      type({
        name: 'string',
        imageName: type('string').describe('Container image name for the tool server'),
        imageVersion: type('string').describe('Container image version/tag'),
        toolDefinition: ToolDefinitionSchema,
        'environmentVariables?': type({ '[string]': 'string' }).describe(
          'Environment variables for the tool server',
        ),
        'replicaCount?': type('number.integer').describe('Number of replicas for the tool server'),
        'description?': type('string').describe('Human-readable description of the tool'),
        'useWorkloadIdentity?': type('boolean').describe(
          'Whether to use Azure Workload Identity for authentication. Requires the mcp.admin role or a role listed in WorkloadIdentitySettings:RequiredRoles; otherwise the request is rejected with 403.',
        ),
      }),
    )
    .output(ToolResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolsName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getToolsNameStatus: t.procedure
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
  getToolsNameLogs: t.procedure
    .input(type({ name: 'string', 'instance?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
