import { Elysia, t } from 'elysia'
import {
  BelegSchema,
  PostenSchema,
  RabattSchema,
  SignierteBelegdatenSchema,
  ZahlungSchema,
} from '../../components/schemas'
import { BelegeModel } from './model'

export const belege = new Elysia()
  .model({
    Beleg: BelegSchema,
    Posten: PostenSchema,
    Rabatt: RabattSchema,
    SignierteBelegdaten: SignierteBelegdatenSchema,
    Zahlung: ZahlungSchema,
  })
  .get('/belege/:belegUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: BelegeModel.getBelegeByBelegUuidParams,
    response: { 200: 'Beleg', 404: t.Void() },
    detail: {
      tags: ['beleg'],
      description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
      operationId: 'getBelegeByBelegUuid',
    },
  })
