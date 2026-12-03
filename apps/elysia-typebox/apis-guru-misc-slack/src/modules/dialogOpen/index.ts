import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { DialogOpenModel } from './model'

export const dialogOpen = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/dialog.open', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DialogOpenModel.dialog_openQuery,
    headers: DialogOpenModel.dialog_openHeaders,
    response: {
      200: DialogOpenModel.dialog_openResponse200,
      default: DialogOpenModel.dialog_openResponsedefault,
    },
    detail: {
      tags: ['dialog'],
      description: 'Open a dialog with a user',
      operationId: 'dialog_open',
      security: [{ slackAuth: ['none'] }],
    },
  })
