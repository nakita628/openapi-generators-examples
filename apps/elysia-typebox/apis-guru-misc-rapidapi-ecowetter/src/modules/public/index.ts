import { Elysia } from 'elysia'
import { PublicModel } from './model'

export const publicModule = new Elysia().get('/public/history', ({ query }) => { throw new Error('Not implemented') }, {
  query: PublicModel.getPublicHistoryQuery,
  response: { 200: PublicModel.getPublicHistoryResponse200 },
  detail: {
    tags: ['default'],
    summary: 'Wetter 2021 für Berlin, Reichstag',
    description:
      'Abfrage der Wettervorhersage für einen Ort, der entweder durch Angabe eines Suchbegriffs mit dem Parameter `q` oder durch Geo-Koordinaten in den Parametern `lat` und `lon` spezifiziert wird.',
    operationId: 'getPublicHistory',
  },
})
