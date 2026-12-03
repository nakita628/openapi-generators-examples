import { Elysia, t } from 'elysia'
import { ErrorModelSchema, JournalInstructionSchema } from '../../components/schemas'
import { JournalinstructionModel } from './model'

export const journalinstruction = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, JournalInstruction: JournalInstructionSchema })
  .get('/JournalInstruction/:JournalInstructionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JournalinstructionModel.GetJournalInstructionTemplateParams,
    headers: JournalinstructionModel.GetJournalInstructionTemplateHeaders,
    response: {
      200: 'JournalInstruction',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Gets the Journal instructions template for the application',
      description: 'Retrurns the specified journal instruction from the application',
      operationId: 'GetJournalInstructionTemplate',
    },
  })
  .put('/JournalInstruction/:JournalInstructionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JournalinstructionModel.PutJournalInstructionTemplateParams,
    headers: JournalinstructionModel.PutJournalInstructionTemplateHeaders,
    response: {
      200: 'JournalInstruction',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Update a Journal Instruction template',
      description: 'Updates the existing specified Journal instruction template object',
      operationId: 'PutJournalInstructionTemplate',
    },
  })
  .delete('/JournalInstruction/:JournalInstructionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: JournalinstructionModel.DeleteJournalInstructionTemplateParams,
    headers: JournalinstructionModel.DeleteJournalInstructionTemplateHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Deletes a Journal instruction template',
      description: 'Delete the specified Journal instruction template object',
      operationId: 'DeleteJournalInstructionTemplate',
    },
  })
