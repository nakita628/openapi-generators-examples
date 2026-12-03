import { Elysia, t } from 'elysia'
import { ChangesModel } from './model'

export const changes = new Elysia()
  .get('/changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChangesModel.getChangesQuery,
    response: { 200: ChangesModel.getChangesResponse200 },
    detail: {
      tags: ['Tracking changes'],
      summary: 'List changes',
      description:
        'Whenever Orthanc receives a new DICOM instance, this event is recorded in the so-called _Changes Log_. This enables remote scripts to react to the arrival of new DICOM resources. A typical application is auto-routing, where an external script waits for a new DICOM instance to arrive into Orthanc, then forward this instance to another modality.',
      operationId: 'getChanges',
    },
  })
  .delete('/changes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Tracking changes'],
      summary: 'Clear changes',
      description: 'Clear the full history stored in the changes log',
      operationId: 'deleteChanges',
    },
  })
