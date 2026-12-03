import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmountSchema,
  ChargeTypeSchema,
  ProjectCreateOrUpdateSchema,
  ProjectSchema,
  ProjectStatusSchema,
  ProjectsSchema,
  TaskSchema,
  TasksSchema,
  TimeEntriesSchema,
  TimeEntrySchema,
} from '../components'

const t = initTRPC.create()

export const ProjectsRouter = t.router({
  getProjects: t.procedure
    .input(
      type({
        'projectIds?': 'string.uuid[]',
        'contactID?': 'string.uuid',
        'states?': 'string',
        'page?': 'number.integer',
        'pageSize?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(ProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(ProjectCreateOrUpdateSchema)
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(type({ projectId: 'string.uuid' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'contactId?': type('string.uuid').describe(
          'Identifier of the contact this project was created for.',
        ),
        name: type('string').describe('Name of the project.'),
        'estimateAmount?': 'number',
        'deadlineUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Deadline for the project. UTC Date Time in ISO-8601 format.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
    .input(type({ projectId: 'string.uuid', status: ProjectStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTasks: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
        'taskIds?': 'string',
        'chargeType?': ChargeTypeSchema,
      }),
    )
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTasks: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        name: type('string').describe('Name of the task. Max length 100 characters.'),
        rate: AmountSchema,
        chargeType: ChargeTypeSchema,
        'estimateMinutes?': type('number.integer').describe(
          'An estimated time to perform the task',
        ),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTasksTaskId: t.procedure
    .input(type({ projectId: 'string.uuid', taskId: 'string.uuid' }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdTasksTaskId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        taskId: 'string.uuid',
        name: type('string').describe('Name of the task. Max length 100 characters.'),
        rate: AmountSchema,
        chargeType: ChargeTypeSchema,
        'estimateMinutes?': type('number.integer').describe(
          'An estimated time to perform the task',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTasksTaskId: t.procedure
    .input(type({ projectId: 'string.uuid', taskId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTime: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        'userId?': 'string.uuid',
        'taskId?': 'string.uuid',
        'invoiceId?': 'string.uuid',
        'contactId?': 'string.uuid',
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
        'states?': 'string[]',
        'isChargeable?': 'boolean',
        'dateAfterUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dateBeforeUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(TimeEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTime: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        userId: type('string.uuid').describe(
          'The xero user identifier of the person logging the time.',
        ),
        taskId: type('string.uuid').describe(
          'Identifier of the task that time entry is logged against.',
        ),
        dateUtc: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time entry is logged on. UTC Date Time in ISO-8601 format.'),
        duration: type('number.integer').describe(
          'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
        ),
        'description?': type('string').describe(
          'An optional description of the time entry, will be set to null if not provided during update.',
        ),
      }),
    )
    .output(TimeEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(type({ projectId: 'string.uuid', timeEntryId: 'string.uuid' }))
    .output(TimeEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(
      type({
        projectId: 'string.uuid',
        timeEntryId: 'string.uuid',
        userId: type('string.uuid').describe(
          'The xero user identifier of the person logging the time.',
        ),
        taskId: type('string.uuid').describe(
          'Identifier of the task that time entry is logged against.',
        ),
        dateUtc: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time entry is logged on. UTC Date Time in ISO-8601 format.'),
        duration: type('number.integer').describe(
          'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
        ),
        'description?': type('string').describe(
          'An optional description of the time entry, will be set to null if not provided during update.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(type({ projectId: 'string.uuid', timeEntryId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
