import { Elysia, t } from 'elysia'
import { PeersModel } from './model'

export const peers = new Elysia()
  .get('/peers', ({ query }) => { throw new Error('Not implemented') }, {
    query: PeersModel.getPeersQuery,
    response: { 200: PeersModel.getPeersResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List Orthanc peers',
      description:
        'List all the Orthanc peers that are known to Orthanc. This corresponds either to the content of the `OrthancPeers` configuration option, or to the information stored in the database if `OrthancPeersInDatabase` is `true`.',
      operationId: 'getPeers',
    },
  })
  .get('/peers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeersModel.getPeersByIdParams,
    response: { 200: PeersModel.getPeersByIdResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'List operations on peer',
      description: 'List the operations that are available for an Orthanc peer.',
      operationId: 'getPeersById',
    },
  })
  .put('/peers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PeersModel.putPeersByIdParams,
    body: PeersModel.putPeersByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Update Orthanc peer',
      description:
        'Define a new Orthanc peer, or update an existing one. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      operationId: 'putPeersById',
    },
  })
  .delete('/peers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeersModel.deletePeersByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Networking'],
      summary: 'Delete Orthanc peer',
      description:
        'Delete one Orthanc peer. This change is permanent iff. `OrthancPeersInDatabase` is `true`, otherwise it is lost at the next restart of Orthanc.',
      operationId: 'deletePeersById',
    },
  })
  .get('/peers/:id/configuration', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeersModel.getPeersByIdConfigurationParams,
    response: { 200: PeersModel.getPeersByIdConfigurationResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Get peer configuration',
      description: 'Get detailed information about the configuration of some Orthanc peer',
      operationId: 'getPeersByIdConfiguration',
    },
  })
  .post('/peers/:id/store', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PeersModel.postPeersByIdStoreParams,
    body: PeersModel.postPeersByIdStoreBody,
    response: { 200: PeersModel.postPeersByIdStoreResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Send to Orthanc peer',
      description:
        'Send DICOM resources stored locally to some remote Orthanc peer whose identifier is provided in the URL: https://book.orthanc-server.com/users/rest.html#sending-one-resource',
      operationId: 'postPeersByIdStore',
    },
  })
  .post('/peers/:id/store-straight', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeersModel.postPeersByIdStoreStraightParams,
    response: { 200: PeersModel.postPeersByIdStoreStraightResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Straight store to peer',
      description:
        'Synchronously send the DICOM instance in the POST body to the Orthanc peer whose identifier is provided in URL, without having to first store it locally within Orthanc. This is an alternative to command-line tools such as `curl`.',
      operationId: 'postPeersByIdStoreStraight',
    },
  })
  .get('/peers/:id/system', ({ params }) => { throw new Error('Not implemented') }, {
    params: PeersModel.getPeersByIdSystemParams,
    response: { 200: PeersModel.getPeersByIdSystemResponse200 },
    detail: {
      tags: ['Networking'],
      summary: 'Get peer system information',
      description:
        'Get system information about some Orthanc peer. This corresponds to doing a `GET` request against the `/system` URI of the remote peer. This route can be used to test connectivity.',
      operationId: 'getPeersByIdSystem',
    },
  })
