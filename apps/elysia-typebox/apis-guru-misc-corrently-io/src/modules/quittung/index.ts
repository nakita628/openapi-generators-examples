import { Elysia, t } from 'elysia'
import { QuittungModel } from './model'

export const quittung = new Elysia()
  .post('/quittung/commit', ({ body }) => { throw new Error('Not implemented') }, {
    body: QuittungModel.quittungComitBody,
    response: { 200: QuittungModel.quittungComitResponse200 },
    detail: {
      tags: ['Strom-Quittung'],
      summary:
        'Finishs a collection of data and finalizes receipt. Use this method after collecting all data via quittung/prepare',
      description:
        'Uses collected fields or provided fields to create a final receipt (Strom-Quittung).\n',
      operationId: 'quittungComit',
    },
  })
  .post('/quittung/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: QuittungModel.quittungCreateBody,
    response: { 200: QuittungModel.quittungCreateResponse200 },
    detail: {
      tags: ['Strom-Quittung'],
      summary: 'Create a receipt for an energy delivery (only valid in Germany).',
      description:
        'Creates a full featured receipt (Quittung) for an energy delivery as it appears on a charging session or similar events. Allows to embed receipt generation directly into external services.\n',
      operationId: 'quittungCreate',
    },
  })
  .post('/quittung/prepare', ({ body }) => { throw new Error('Not implemented') }, {
    body: QuittungModel.quittungPrepareBody,
    response: { 200: QuittungModel.quittungPrepareResponse200 },
    detail: {
      tags: ['Strom-Quittung'],
      summary: 'Allows to collect data with several requests (or a single) for a receipt.',
      description:
        'During the first call an account parameter will be returned within the result object. Any other parameter will be set inside the preperation. If account is put into body/request in following requests, the existing collection will be extended/updated with the provided body parameters/values.\n',
      operationId: 'quittungPrepare',
    },
  })
  .post('/quittung/tse', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuittungModel.quittungTSEQuery,
    response: { 200: QuittungModel.quittungTSEResponse200 },
    detail: {
      tags: ['Strom-Quittung', 'TSE'],
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) Data for a given receipt (Strom-Quittung).',
      description:
        'Allows to retrieve all relevant data assiciated to a TSE service call. E.q. Input parameters, public key and signature.\n',
      operationId: 'quittungTSE',
    },
  })
  .post('/quittung/tsedata', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuittungModel.quittungTSEDataQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Strom-Quittung', 'TSE'],
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) raw data  only for a given receipt (Strom-Quittung).',
      description: 'Allows to retrieve input string for a signing process.\n',
      operationId: 'quittungTSEData',
    },
  })
  .post('/quittung/tsesignature', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuittungModel.quittungTSEsignatureQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Strom-Quittung', 'TSE'],
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) Signature only for a given receipt (Strom-Quittung).',
      description: 'Allows to retrieve digital signature for a given receipt.\n',
      operationId: 'quittungTSEsignature',
    },
  })
  .get('/quittung/zugferd', ({ query }) => { throw new Error('Not implemented') }, {
    query: QuittungModel.quittungZugferdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Strom-Quittung', 'TSE'],
      summary: 'Retrieve Zugferd XML for a given receipt (Strom-Quittung).',
      description: 'Allows to retrieve XML of the zugferd invoice.\n',
      operationId: 'quittungZugferd',
    },
  })
