import { Elysia, t } from 'elysia'
import {
  ContactsDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  FileDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  StringDTOSchema,
  TimeDTOSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    ContactsDTO: ContactsDTOSchema,
    CustomFieldDTO: CustomFieldDTOSchema,
    CustomFieldsDTO: CustomFieldsDTOSchema,
    FileDTO: FileDTOSchema,
    InstructionsDTO: InstructionsDTOSchema,
    ProjectDatesDTO: ProjectDatesDTOSchema,
    StringDTO: StringDTOSchema,
    TimeDTO: TimeDTOSchema,
  })
  .delete('/tasks/:taskId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.delete_14Params,
    query: TasksModel.delete_14Query,
    response: { 204: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Removes a task.',
      description: 'Removes a task.',
      operationId: 'delete_14',
    },
  })
  .put('/tasks/:taskId/clientTaskPONumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateClientTaskPONumberParams,
    body: 'StringDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Updates Client Task PO Number of a given task.',
      description: 'Updates Client Task PO Number of a given task.',
      operationId: 'updateClientTaskPONumber',
    },
  })
  .get('/tasks/:taskId/contacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getContacts_1Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Returns contacts of a given task.',
      description: 'Returns contacts of a given task.',
      operationId: 'getContacts_1',
    },
  })
  .put('/tasks/:taskId/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateContacts_1Params,
    body: 'ContactsDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Updates contacts of a given task.',
      description: 'Updates contacts of a given task.',
      operationId: 'updateContacts_1',
    },
  })
  .get('/tasks/:taskId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getCustomFields_7Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Returns custom fields of a given task.',
      description: 'Returns custom fields of a given task.',
      operationId: 'getCustomFields_7',
    },
  })
  .put('/tasks/:taskId/customFields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateCustomFields_5Params,
    body: 'CustomFieldsDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Updates custom fields of a given task.',
      description: 'Updates custom fields of a given task.',
      operationId: 'updateCustomFields_5',
    },
  })
  .get('/tasks/:taskId/dates', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getDates_3Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Returns dates of a given task.',
      description: 'Returns dates of a given task.',
      operationId: 'getDates_3',
    },
  })
  .put('/tasks/:taskId/dates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateDates_2Params,
    body: 'ProjectDatesDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Updates dates of a given task.',
      description: 'Updates dates of a given task.',
      operationId: 'updateDates_2',
    },
  })
  .get('/tasks/:taskId/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getTaskFilesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Returns lists of files of a given task.',
      description:
        'Returns several lists of files for a given task: input files divided by type, output files, bundles, files per job, preview files.',
      operationId: 'getTaskFiles',
    },
  })
  .post('/tasks/:taskId/files/input', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.addFileParams,
    body: 'FileDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Adds files to a given task.',
      description: 'Adds files to a given task.',
      operationId: 'addFile',
    },
  })
  .get('/tasks/:taskId/instructions', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getInstructions_2Params,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Returns instructions of a given task.',
      description: 'Returns instructions of a given task.',
      operationId: 'getInstructions_2',
    },
  })
  .put('/tasks/:taskId/instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateInstructions_3Params,
    body: 'InstructionsDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Updates instructions of a given task.',
      description: 'Updates instructions of a given task.',
      operationId: 'updateInstructions_3',
    },
  })
  .put('/tasks/:taskId/name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateNameParams,
    body: 'StringDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Updates name of a given task.',
      description: 'Updates name of a given task.',
      operationId: 'updateName',
    },
  })
  .get('/tasks/:taskId/progress', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getProgressParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Returns progress of a given task.',
      description:
        "Returns progress of a given task. Progress contains information about task's status (ie. opened or ready) and current phase (ie. translation). Workflow phase is defined as the first one which contains not ready jobs (ie. opened or started). When no such job exists then workflow phase is not included.",
      operationId: 'getProgress',
    },
  })
  .post('/tasks/:taskId/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.start_1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Tasks (Classic)'],
      summary: 'Starts a task.',
      description: 'Starts a task.',
      operationId: 'start_1',
    },
  })
