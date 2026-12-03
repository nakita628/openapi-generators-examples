import { Elysia, t } from 'elysia'
import {
  AbschlussbelegdatenSchema,
  BelegSchema,
  BelegdatenSchema,
  BelegeSchema,
  BelegformatSchema,
  ExportformatSchema,
  MonatsbelegSchema,
  PostenSchema,
  RabattSchema,
  RegistrierkasseSchema,
  SignierteBelegdatenSchema,
  ZahlungSchema,
} from '../../components/schemas'
import { RegistrierkassenModel } from './model'

export const registrierkassen = new Elysia()
  .model({
    Abschlussbelegdaten: AbschlussbelegdatenSchema,
    Beleg: BelegSchema,
    Belegdaten: BelegdatenSchema,
    Belege: BelegeSchema,
    Belegformat: BelegformatSchema,
    Exportformat: ExportformatSchema,
    Monatsbeleg: MonatsbelegSchema,
    Posten: PostenSchema,
    Rabatt: RabattSchema,
    Registrierkasse: RegistrierkasseSchema,
    SignierteBelegdaten: SignierteBelegdatenSchema,
    Zahlung: ZahlungSchema,
  })
  .get('/registrierkassen/:registrierkasseUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegistrierkassenModel.getRegistrierkasseParams,
    response: { 200: 'Registrierkasse', 404: t.Void() },
    detail: {
      tags: ['registrierkasse'],
      description: 'Returns information about a particular `Registrierkasse`.',
      operationId: 'getRegistrierkasse',
    },
  })
  .post('/registrierkassen/:registrierkasseUuid/abschluss', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistrierkassenModel.createAbschlussParams,
    body: 'Abschlussbelegdaten',
    response: { 201: t.Void() },
    detail: {
      tags: ['beleg'],
      description: 'Generates an `Abschlussbeleg`.',
      operationId: 'createAbschluss',
    },
  })
  .get('/registrierkassen/:registrierkasseUuid/belege', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RegistrierkassenModel.getBelegeParams,
    query: RegistrierkassenModel.getBelegeQuery,
    response: { 200: 'Belege' },
    detail: {
      tags: ['beleg'],
      description: 'Retrieves the `Beleg` collection from the "Datenerfassungsprotokoll".',
      operationId: 'getBelege',
    },
  })
  .get('/registrierkassen/:registrierkasseUuid/belege/:belegUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegistrierkassenModel.getBelegParams,
    response: { 200: 'Beleg', 404: t.Void() },
    detail: {
      tags: ['beleg'],
      description: 'Retrieves a particular `Beleg` from the "Datenerfassungsprotokoll".',
      operationId: 'getBeleg',
    },
  })
  .put('/registrierkassen/:registrierkasseUuid/belege/:belegUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RegistrierkassenModel.addBelegParams,
    body: 'Belegdaten',
    response: {
      201: t.Void(),
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['beleg'],
      description: 'Signs a receipt and stores it in the "Datenerfassungsprotokoll".',
      operationId: 'addBeleg',
    },
  })
  .get('/registrierkassen/:registrierkasseUuid/dep', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegistrierkassenModel.getDEPParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['registrierkasse'],
      description: 'Generates a DEP file.',
      operationId: 'getDEP',
    },
  })
  .get('/registrierkassen/:registrierkasseUuid/monatsbelege', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RegistrierkassenModel.getMonatsbelegeParams,
    query: RegistrierkassenModel.getMonatsbelegeQuery,
    response: { 200: RegistrierkassenModel.getMonatsbelegeResponse200 },
    detail: {
      tags: ['monatsbelege'],
      description: 'Returns a list of `Monatsbelege`.',
      operationId: 'getMonatsbelege',
    },
  })
