import { Elysia, t } from 'elysia'
import {
  ErrorCodeSchema,
  LinksSchema,
  MetaSchema,
  OBError1Schema,
  OBErrorResponse1Schema,
  OBParty2Schema,
  OBReadDataParty2Schema,
  OBReadParty2Schema,
} from '../../components/schemas'
import { PartyModel } from './model'

export const party = new Elysia()
  .model({
    ErrorCode: ErrorCodeSchema,
    Links: LinksSchema,
    Meta: MetaSchema,
    OBError1: OBError1Schema,
    OBErrorResponse1: OBErrorResponse1Schema,
    OBParty2: OBParty2Schema,
    OBReadDataParty2: OBReadDataParty2Schema,
    OBReadParty2: OBReadParty2Schema,
  })
  .get('/party', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PartyModel.getPartyHeaders,
    response: {
      200: 'OBReadParty2',
      400: 'OBErrorResponse1',
      401: t.Void(),
      403: 'OBErrorResponse1',
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'OBErrorResponse1',
    },
    detail: {
      tags: ['Parties'],
      summary: 'Get Party',
      description: 'Get Party',
      operationId: 'getParty',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
