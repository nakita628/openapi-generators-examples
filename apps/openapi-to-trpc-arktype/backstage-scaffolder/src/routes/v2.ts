import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DryRunResultSchema,
  JsonObjectSchema,
  ListActionsResponseSchema,
  ListTasksResponseSchema,
  ListTemplatingExtensionsResponseSchema,
  ScaffolderScaffoldOptionsSchema,
  SerializedTaskEventSchema,
  SerializedTaskSchema,
  TaskStatusSchema,
  TemplateParameterSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2TemplatesNamespaceKindNameParameterSchema: t.procedure
    .input(type({ namespace: 'string', kind: 'string', name: 'string' }))
    .output(TemplateParameterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Actions: t.procedure.output(ListActionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2Tasks: t.procedure
    .input(
      type({
        'createdBy?': 'string[]',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'order?': 'string[]',
        'status?': 'string[]',
      }),
    )
    .output(ListTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Tasks: t.procedure
    .input(ScaffolderScaffoldOptionsSchema)
    .output(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskId: t.procedure
    .input(type({ taskId: 'string' }))
    .output(SerializedTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdCancel: t.procedure
    .input(type({ taskId: 'string' }))
    .output(type({ 'status?': TaskStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TasksTaskIdRetry: t.procedure
    .input(type({ taskId: 'string', 'secrets?': type({ '[string]': 'string' }) }))
    .output(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TasksTaskIdEvents: t.procedure
    .input(type({ 'after?': 'number.integer', taskId: 'string' }))
    .output(type(SerializedTaskEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DryRun: t.procedure
    .input(
      type({
        template: type({}),
        values: JsonObjectSchema,
        'secrets?': type({ '[string]': 'string' }),
        directoryContents: type(type({ 'path?': 'string', 'base64Content?': 'string' })).array(),
      }),
    )
    .output(
      type(DryRunResultSchema).and(
        type({
          steps: type(
            type({ id: 'string', name: 'string', action: 'string' }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) =>
                  ['id', 'name', 'action'].includes(key) || type('unknown').allows(value),
              ),
            ),
          ).array(),
          'directoryContents?': type(
            type({ path: 'string', 'executable?': 'boolean', base64Content: 'string' }),
          ).array(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2AutocompleteProviderResource: t.procedure
    .input(
      type({
        provider: 'string',
        resource: 'string',
        context: type({ '[string]': 'string' }),
        token: 'string',
      }),
    )
    .output(type({ results: type(type({ 'title?': 'string', id: 'string' })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TemplatingExtensions: t.procedure
    .output(ListTemplatingExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
