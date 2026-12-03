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
  TaskDTOSchema,
  TaskFinanceDTOSchema,
  TaskJobsDTOSchema,
  TimeDTOSchema,
} from '../../components/schemas'
import { QuotesModel } from './model'

export const quotes = new Elysia()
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
    TaskDTO: TaskDTOSchema,
    TaskFinanceDTO: TaskFinanceDTOSchema,
    TaskJobsDTO: TaskJobsDTOSchema,
    TimeDTO: TimeDTOSchema,
  })
  .get('/quotes/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuotesModel.getAllIds_7Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: "Returns quotes' internal identifiers.",
      description: "Returns quotes' internal identifiers.",
      operationId: 'getAllIds_7',
    },
  })
  .get('/quotes/:quoteId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getById_8Params,
    query: QuotesModel.getById_8Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Returns quote details.',
      description:
        'Returns quote details. If the specified quote ID refers to Smart Quote, 400 Bad Request is returned instead.',
      operationId: 'getById_8',
    },
  })
  .delete('/quotes/:quoteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.delete_13Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Removes a quote.',
      description: 'Removes a quote.',
      operationId: 'delete_13',
    },
  })
  .post('/quotes/:quoteId/confirmation/send', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.send_1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Sends a quote for customer confirmation.',
      description:
        'Sends a quote for customer confirmation. Quote status is changed to SENT and a document is sent to the customer.',
      operationId: 'send_1',
    },
  })
  .get('/quotes/:quoteId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getCustomFields_6Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Returns custom fields of a given quote.',
      description: 'Returns custom fields of a given quote.',
      operationId: 'getCustomFields_6',
    },
  })
  .put('/quotes/:quoteId/customFields', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.updateCustomFields_4Params,
    body: 'CustomFieldsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Updates custom fields of a given quote.',
      description: 'Updates custom fields of a given quote.',
      operationId: 'updateCustomFields_4',
    },
  })
  .get('/quotes/:quoteId/dates', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getDates_2Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Returns dates of a given quote.',
      description: 'Returns dates of a given quote.',
      operationId: 'getDates_2',
    },
  })
  .get('/quotes/:quoteId/finance', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getFinance_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Returns finance of a given quote.',
      description: 'Returns finance of a given quote.',
      operationId: 'getFinance_1',
    },
  })
  .post('/quotes/:quoteId/finance/payables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.createPayable_1Params,
    body: 'PayableCreateDTO',
    response: { default: 'PayableDTO' },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Adds a payable.',
      description: 'Adds a payable.',
      operationId: 'createPayable_1',
    },
  })
  .put('/quotes/:quoteId/finance/payables/:payableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.updatePayable_1Params,
    body: 'PayableDTO',
    response: { default: 'PayableDTO' },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
      operationId: 'updatePayable_1',
    },
  })
  .delete('/quotes/:quoteId/finance/payables/:payableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.deletePayable_1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      operationId: 'deletePayable_1',
    },
  })
  .post('/quotes/:quoteId/finance/receivables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.createReceivable_1Params,
    body: 'ReceivableCreateDTO',
    response: { default: 'ReceivableDTO' },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Adds a receivable.',
      description: 'Adds a receivable.',
      operationId: 'createReceivable_1',
    },
  })
  .put('/quotes/:quoteId/finance/receivables/:receivableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.updateReceivable_1Params,
    body: 'ReceivableDTO',
    response: { default: 'ReceivableDTO' },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
      operationId: 'updateReceivable_1',
    },
  })
  .delete('/quotes/:quoteId/finance/receivables/:receivableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.deleteReceivable_1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable_1',
    },
  })
  .get('/quotes/:quoteId/instructions', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getInstructions_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Returns instructions of a given quote.',
      description: 'Returns instructions of a given quote.',
      operationId: 'getInstructions_1',
    },
  })
  .put('/quotes/:quoteId/instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.updateInstructions_2Params,
    body: 'InstructionsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Updates instructions of a given quote.',
      description: 'Updates instructions of a given quote.',
      operationId: 'updateInstructions_2',
    },
  })
  .post('/quotes/:quoteId/languageCombinations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.createLanguageCombination_1Params,
    body: 'CommonLanguageCombinationDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Creates a new language combination for a given quote without creating a task.',
      description: 'Creates a new language combination for a given quote without creating a task.',
      operationId: 'createLanguageCombination_1',
    },
  })
  .post('/quotes/:quoteId/start', ({ params }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.startParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Starts a quote.',
      description: 'Starts a quote.',
      operationId: 'start',
    },
  })
  .post('/quotes/:quoteId/tasks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.createTask_1Params,
    body: 'TaskDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Classic)'],
      summary: 'Creates a new task for a given quote.',
      description:
        'Creates a new task for a given quote. Required fields are presented in the example.',
      operationId: 'createTask_1',
    },
  })
