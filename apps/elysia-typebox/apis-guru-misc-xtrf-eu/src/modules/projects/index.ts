import { Elysia, t } from 'elysia'
import {
  ChargeLanguageCombinationDTOSchema,
  ClassicPeopleDTOSchema,
  CommonLanguageCombinationDTOSchema,
  ContactsDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  FileDTOSchema,
  InstructionsDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ProjectDatesDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  ResponsiblePersonsDTOSchema,
  TaskCreateDTOSchema,
  TaskFileDTOSchema,
  TimeDTOSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    ChargeLanguageCombinationDTO: ChargeLanguageCombinationDTOSchema,
    ClassicPeopleDTO: ClassicPeopleDTOSchema,
    CommonLanguageCombinationDTO: CommonLanguageCombinationDTOSchema,
    ContactsDTO: ContactsDTOSchema,
    CustomFieldDTO: CustomFieldDTOSchema,
    CustomFieldsDTO: CustomFieldsDTOSchema,
    FileDTO: FileDTOSchema,
    InstructionsDTO: InstructionsDTOSchema,
    PayableCreateDTO: PayableCreateDTOSchema,
    PayableDTO: PayableDTOSchema,
    ProjectDatesDTO: ProjectDatesDTOSchema,
    ReceivableCreateDTO: ReceivableCreateDTOSchema,
    ReceivableDTO: ReceivableDTOSchema,
    ResponsiblePersonsDTO: ResponsiblePersonsDTOSchema,
    TaskCreateDTO: TaskCreateDTOSchema,
    TaskFileDTO: TaskFileDTOSchema,
    TimeDTO: TimeDTOSchema,
  })
  .post('/projects', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Creates a new Classic Project.',
      description:
        'Creates a new Classic Project. If the specified service ID refers to Smart Project, 400 Bad Request is returned instead.',
      operationId: 'create_5',
    },
  })
  .get('/projects/files/:fileId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getFileByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Downloads a file.',
      description: 'Downloads a file.',
      operationId: 'getFileById',
    },
  })
  .get('/projects/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.getAllIds_6Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: "Returns projects' internal identifiers.",
      description: "Returns projects' internal identifiers.",
      operationId: 'getAllIds_6',
    },
  })
  .get('/projects/:projectId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getById_7Params,
    query: ProjectsModel.getById_7Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Returns project details.',
      description:
        'Returns project details. If the specified project ID refers to Smart Project, 400 Bad Request is returned instead.',
      operationId: 'getById_7',
    },
  })
  .delete('/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.delete_12Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Removes a project.',
      description: 'Removes a project.',
      operationId: 'delete_12',
    },
  })
  .get('/projects/:projectId/contacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getContactsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Returns contacts of a given project.',
      description: 'Returns contacts of a given project.',
      operationId: 'getContacts',
    },
  })
  .put('/projects/:projectId/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateContactsParams,
    body: 'ContactsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Updates contacts of a given project.',
      description: 'Updates contacts of a given project.',
      operationId: 'updateContacts',
    },
  })
  .get('/projects/:projectId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getCustomFields_5Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Returns custom fields of a given project.',
      description: 'Returns custom fields of a given project.',
      operationId: 'getCustomFields_5',
    },
  })
  .put('/projects/:projectId/customFields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateCustomFields_3Params,
    body: 'CustomFieldsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Updates custom fields of a given project.',
      description: 'Updates custom fields of a given project.',
      operationId: 'updateCustomFields_3',
    },
  })
  .get('/projects/:projectId/dates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getDates_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Returns dates of a given project.',
      description: 'Returns dates of a given project.',
      operationId: 'getDates_1',
    },
  })
  .put('/projects/:projectId/dates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateDates_1Params,
    body: 'ProjectDatesDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Updates dates of a given project.',
      description: 'Updates dates of a given project.',
      operationId: 'updateDates_1',
    },
  })
  .get('/projects/:projectId/finance', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getFinanceParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Returns finance of a given project.',
      description: 'Returns finance of a given project.',
      operationId: 'getFinance',
    },
  })
  .post('/projects/:projectId/finance/payables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createPayableParams,
    body: 'PayableCreateDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Adds a payable to a project.',
      description: 'Adds a payable to a project.',
      operationId: 'createPayable',
    },
  })
  .put('/projects/:projectId/finance/payables/:payableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updatePayableParams,
    body: 'PayableDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
      operationId: 'updatePayable',
    },
  })
  .delete('/projects/:projectId/finance/payables/:payableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deletePayableParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      operationId: 'deletePayable',
    },
  })
  .post('/projects/:projectId/finance/receivables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createReceivableParams,
    body: 'ReceivableCreateDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Adds a receivable to a project.',
      description: 'Adds a receivable to a project.',
      operationId: 'createReceivable',
    },
  })
  .put('/projects/:projectId/finance/receivables/:receivableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateReceivableParams,
    body: 'ReceivableDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
      operationId: 'updateReceivable',
    },
  })
  .delete('/projects/:projectId/finance/receivables/:receivableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteReceivableParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable',
    },
  })
  .get('/projects/:projectId/instructions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getInstructionsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Returns instructions of a given project.',
      description: 'Returns instructions of a given project.',
      operationId: 'getInstructions',
    },
  })
  .put('/projects/:projectId/instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateInstructions_1Params,
    body: 'InstructionsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Updates instructions of a given project.',
      description: 'Updates instructions of a given project.',
      operationId: 'updateInstructions_1',
    },
  })
  .post('/projects/:projectId/languageCombinations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createLanguageCombinationParams,
    body: 'CommonLanguageCombinationDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Creates a new language combination for a given project without creating a task.',
      description:
        'Creates a new language combination for a given project without creating a task.',
      operationId: 'createLanguageCombination',
    },
  })
  .post('/projects/:projectId/tasks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createTaskParams,
    body: 'TaskCreateDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Classic)'],
      summary: 'Creates a new task for a given project.',
      description:
        'Creates a new task for a given project.<p>\n  Required fields:\n  <ul>\n    <li>languageCombination</li>\n    <li>specializationId</li>\n    <li>workflowId</li>\n  </ul>\n</p>\n',
      operationId: 'createTask',
    },
  })
