import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TaskCompactSchema, UserTaskListCompactSchema } from '../components'

const t = initTRPC.create()

export const userTaskListsRouter = t.router({
  getUserTaskListsUserTaskListGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_task_list_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(UserTaskListCompactSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserTaskListsUserTaskListGidTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed_since: Schema.optionalKey(Schema.String),
          user_task_list_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(TaskCompactSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
