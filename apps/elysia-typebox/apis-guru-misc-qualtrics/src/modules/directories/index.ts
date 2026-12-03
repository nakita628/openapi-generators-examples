import { Elysia, t } from 'elysia'
import { CreateContactInMailingListSchema } from '../../components/schemas'
import { DirectoriesModel } from './model'

export const directories = new Elysia()
  .model({ CreateContactInMailingList: CreateContactInMailingListSchema })
  .post(
    '/directories/:DirectoryId/mailinglists/:MailingListId/contacts',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: DirectoriesModel.CreateContactInMailinglistParams,
      body: 'CreateContactInMailingList',
      response: { 200: t.Void() },
      detail: {
        tags: [],
        summary: 'Create contact in mailing list',
        description: 'Creates a contact in a given mailing list',
        operationId: 'CreateContactInMailinglist',
      },
    },
  )
