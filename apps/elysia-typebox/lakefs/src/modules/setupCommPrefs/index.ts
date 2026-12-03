import { Elysia, t } from 'elysia'
import { CommPrefsInputSchema, ErrorSchema } from '../../components/schemas'
import { SetupCommPrefsModel } from './model'

export const setupCommPrefs = new Elysia()
  .model({ CommPrefsInput: CommPrefsInputSchema, Error: ErrorSchema })
  .post('/setup_comm_prefs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CommPrefsInput',
    response: {
      200: t.Void(),
      400: 'Error',
      409: 'Error',
      412: 'Error',
      429: t.Void(),
      default: 'Error',
    },
    detail: {
      tags: ['internal'],
      summary: 'setup communications preferences',
      operationId: 'setupCommPrefs',
    },
  })
