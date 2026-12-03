import { Elysia, t } from 'elysia'
import { ModalitiesModel } from './model'

export const modalities = new Elysia()
  .get('/modalities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ModalitiesModel.getModalitiesQuery,
    response: { 200: ModalitiesModel.getModalitiesResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List DICOM modalities',
      description:
        'List all the DICOM modalities that are known to Orthanc. This corresponds either to the content of the `DicomModalities` configuration option, or to the information stored in the database if `DicomModalitiesInDatabase` is `true`.',
      operationId: 'getModalities',
    },
  })
  .get('/modalities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.getModalitiesByIdParams,
    response: { 200: ModalitiesModel.getModalitiesByIdResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List operations on modality',
      description: 'List the operations that are available for a DICOM modality.',
      operationId: 'getModalitiesById',
    },
  })
  .put('/modalities/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.putModalitiesByIdParams,
    body: ModalitiesModel.putModalitiesByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Update DICOM modality',
      description:
        'Define a new DICOM modality, or update an existing one. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      operationId: 'putModalitiesById',
    },
  })
  .delete('/modalities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.deleteModalitiesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Delete DICOM modality',
      description:
        'Delete one DICOM modality. This change is permanent iff. `DicomModalitiesInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      operationId: 'deleteModalitiesById',
    },
  })
  .get('/modalities/:id/configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.getModalitiesByIdConfigurationParams,
    response: { 200: ModalitiesModel.getModalitiesByIdConfigurationResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Get modality configuration',
      description: 'Get detailed information about the configuration of some DICOM modality',
      operationId: 'getModalitiesByIdConfiguration',
    },
  })
  .post('/modalities/:id/echo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdEchoParams,
    body: ModalitiesModel.postModalitiesByIdEchoBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Trigger C-ECHO SCU',
      description:
        'Trigger C-ECHO SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-c-echo',
      operationId: 'postModalitiesByIdEcho',
    },
  })
  .post('/modalities/:id/find', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdFindParams,
    body: ModalitiesModel.postModalitiesByIdFindBody,
    response: { 200: ModalitiesModel.postModalitiesByIdFindResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Hierarchical C-FIND SCU',
      description:
        'Trigger a sequence of C-FIND SCU commands against the DICOM modality whose identifier is provided in URL, in order to discover a hierarchy of matching patients/studies/series. Deprecated in favor of `/modalities/{id}/query`.',
      operationId: 'postModalitiesByIdFind',
    },
  })
  .post('/modalities/:id/find-instance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdFindInstanceParams,
    body: ModalitiesModel.postModalitiesByIdFindInstanceBody,
    response: { 200: ModalitiesModel.postModalitiesByIdFindInstanceResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'C-FIND SCU for instances',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find an instance. Deprecated in favor of `/modalities/{id}/query`.',
      operationId: 'postModalitiesByIdFindInstance',
    },
  })
  .post('/modalities/:id/find-patient', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdFindPatientParams,
    body: ModalitiesModel.postModalitiesByIdFindPatientBody,
    response: { 200: ModalitiesModel.postModalitiesByIdFindPatientResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'C-FIND SCU for patients',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a patient. Deprecated in favor of `/modalities/{id}/query`.',
      operationId: 'postModalitiesByIdFindPatient',
    },
  })
  .post('/modalities/:id/find-series', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdFindSeriesParams,
    body: ModalitiesModel.postModalitiesByIdFindSeriesBody,
    response: { 200: ModalitiesModel.postModalitiesByIdFindSeriesResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'C-FIND SCU for series',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a series. Deprecated in favor of `/modalities/{id}/query`.',
      operationId: 'postModalitiesByIdFindSeries',
    },
  })
  .post('/modalities/:id/find-study', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdFindStudyParams,
    body: ModalitiesModel.postModalitiesByIdFindStudyBody,
    response: { 200: ModalitiesModel.postModalitiesByIdFindStudyResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'C-FIND SCU for studies',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL, in order to find a study. Deprecated in favor of `/modalities/{id}/query`.',
      operationId: 'postModalitiesByIdFindStudy',
    },
  })
  .post('/modalities/:id/find-worklist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdFindWorklistParams,
    body: ModalitiesModel.postModalitiesByIdFindWorklistBody,
    response: { 200: ModalitiesModel.postModalitiesByIdFindWorklistResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'C-FIND SCU for worklist',
      description:
        'Trigger C-FIND SCU command against the remote worklists of the DICOM modality whose identifier is provided in URL',
      operationId: 'postModalitiesByIdFindWorklist',
    },
  })
  .post('/modalities/:id/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdMoveParams,
    body: ModalitiesModel.postModalitiesByIdMoveBody,
    response: { 200: ModalitiesModel.postModalitiesByIdMoveResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Trigger C-MOVE SCU',
      description:
        'Start a C-MOVE SCU command as a job, in order to drive the execution of a sequence of C-STORE commands by some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#performing-c-move',
      operationId: 'postModalitiesByIdMove',
    },
  })
  .post('/modalities/:id/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdQueryParams,
    body: ModalitiesModel.postModalitiesByIdQueryBody,
    response: { 200: ModalitiesModel.postModalitiesByIdQueryResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Trigger C-FIND SCU',
      description:
        'Trigger C-FIND SCU command against the DICOM modality whose identifier is provided in URL: https://book.orthanc-server.com/users/rest.html#performing-query-retrieve-c-find-and-find-with-rest',
      operationId: 'postModalitiesByIdQuery',
    },
  })
  .post('/modalities/:id/storage-commitment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdStorageCommitmentParams,
    body: ModalitiesModel.postModalitiesByIdStorageCommitmentBody,
    response: { 200: ModalitiesModel.postModalitiesByIdStorageCommitmentResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Trigger storage commitment request',
      description:
        'Trigger a storage commitment request to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
      operationId: 'postModalitiesByIdStorageCommitment',
    },
  })
  .post('/modalities/:id/store', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdStoreParams,
    body: ModalitiesModel.postModalitiesByIdStoreBody,
    response: { 200: ModalitiesModel.postModalitiesByIdStoreResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Trigger C-STORE SCU',
      description:
        'Start a C-STORE SCU command as a job, in order to send DICOM resources stored locally to some remote DICOM modality whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#rest-store-scu',
      operationId: 'postModalitiesByIdStore',
    },
  })
  .post('/modalities/:id/store-straight', ({ params }) => { throw new Error('Not implemented') }, {
    params: ModalitiesModel.postModalitiesByIdStoreStraightParams,
    response: { 200: ModalitiesModel.postModalitiesByIdStoreStraightResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Straight C-STORE SCU',
      description:
        'Synchronously send the DICOM instance in the POST body to the remote DICOM modality whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `storescu` from DCMTK or dcm4che.',
      operationId: 'postModalitiesByIdStoreStraight',
    },
  })
