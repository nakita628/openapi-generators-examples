import { Elysia } from 'elysia'
import { ErrorModelSchema, LinkSchema, LinkCollectionSchema } from '../../components/schemas'
import { JournalinstructionsModel } from './model'

export const journalinstructions = new Elysia()
  .model({ ErrorModel: ErrorModelSchema, Link: LinkSchema, LinkCollection: LinkCollectionSchema })
  .get('/JournalInstructions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JournalinstructionsModel.GetJournalInstructionTemplatesHeaders,
    response: {
      200: 'LinkCollection',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Gets the Journal instructions templates for the application',
      description: 'Get links to all journal instruction templates for the application',
      operationId: 'GetJournalInstructionTemplates',
    },
  })
  .post('/JournalInstructions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: JournalinstructionsModel.PostJournalInstructionTemplateHeaders,
    response: {
      201: 'Link',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Journals'],
      summary: 'Creates a new Journal Instruction template',
      description: 'Creates a new Journal instruction teamplte object',
      operationId: 'PostJournalInstructionTemplate',
    },
  })
