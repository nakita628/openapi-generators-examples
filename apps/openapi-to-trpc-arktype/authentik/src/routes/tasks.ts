import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalTaskStatusSchema,
  PaginatedScheduleListSchema,
  PaginatedTaskListSchema,
  ScheduleSchema,
  TaskAggregatedStatusEnumSchema,
  TaskSchema,
  TaskStatusEnumSchema,
  WorkerSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasksSchedules: t.procedure
    .input(
      type({
        'actor_name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'paused?': 'boolean',
        'rel_obj_content_type__app_label?': 'string',
        'rel_obj_content_type__model?': 'string',
        'rel_obj_id?': 'string',
        'rel_obj_id__isnull?': 'boolean',
        'search?': 'string',
      }),
    )
    .output(PaginatedScheduleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksSchedulesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksSchedulesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'rel_obj_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        crontab: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('When to schedule tasks'),
        'paused?': type('boolean').describe('Pause this schedule'),
      }),
    )
    .output(ScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksSchedulesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'rel_obj_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).or('null'),
        'crontab?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('When to schedule tasks'),
        'paused?': type('boolean').describe('Pause this schedule'),
      }),
    )
    .output(ScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksSchedulesIdSend: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTasksTasks: t.procedure
    .input(
      type({
        'actor_name?': 'string',
        'aggregated_status?': type(TaskAggregatedStatusEnumSchema).array(),
        'message_id?': 'string.uuid',
        'message_id__in?': 'string.uuid[]',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'queue_name?': 'string',
        'rel_obj_content_type__app_label?': 'string',
        'rel_obj_content_type__model?': 'string',
        'rel_obj_id?': 'string',
        'rel_obj_id__isnull?': 'boolean',
        'search?': 'string',
        'state?': TaskStatusEnumSchema.describe('Task status\n\n'),
      }),
    )
    .output(PaginatedTaskListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTasksMessageId: t.procedure
    .input(type({ message_id: 'string.uuid' }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTasksMessageIdRetry: t.procedure
    .input(type({ message_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTasksStatus: t.procedure.output(GlobalTaskStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTasksWorkers: t.procedure.output(type(WorkerSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
