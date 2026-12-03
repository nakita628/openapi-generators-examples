import { Elysia } from 'elysia'
import {
  GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema,
  GoogleCloudEssentialcontactsV1ContactSchema,
  GoogleCloudEssentialcontactsV1ListContactsResponseSchema,
  GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema,
  GoogleProtobufEmptySchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudEssentialcontactsV1ComputeContactsResponse:
      GoogleCloudEssentialcontactsV1ComputeContactsResponseSchema,
    GoogleCloudEssentialcontactsV1Contact: GoogleCloudEssentialcontactsV1ContactSchema,
    GoogleCloudEssentialcontactsV1ListContactsResponse:
      GoogleCloudEssentialcontactsV1ListContactsResponseSchema,
    GoogleCloudEssentialcontactsV1SendTestMessageRequest:
      GoogleCloudEssentialcontactsV1SendTestMessageRequestSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
  })
  .get('/v1/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.essentialcontactsProjectsContactsGetParams,
    query: V1Model.essentialcontactsProjectsContactsGetQuery,
    response: { 200: 'GoogleCloudEssentialcontactsV1Contact' },
    detail: {
      tags: ['projects'],
      description: 'Gets a single contact.',
      operationId: 'essentialcontacts.projects.contacts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:resource', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.essentialcontactsProjectsContactsDeleteParams,
    query: V1Model.essentialcontactsProjectsContactsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a contact.',
      operationId: 'essentialcontacts.projects.contacts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:resource', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.essentialcontactsProjectsContactsPatchParams,
    query: V1Model.essentialcontactsProjectsContactsPatchQuery,
    body: 'GoogleCloudEssentialcontactsV1Contact',
    response: { 200: 'GoogleCloudEssentialcontactsV1Contact' },
    detail: {
      tags: ['projects'],
      description: "Updates a contact. Note: A contact's email address cannot be changed.",
      operationId: 'essentialcontacts.projects.contacts.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:resource/contacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.essentialcontactsProjectsContactsListParams,
    query: V1Model.essentialcontactsProjectsContactsListQuery,
    response: { 200: 'GoogleCloudEssentialcontactsV1ListContactsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the contacts that have been set on a resource.',
      operationId: 'essentialcontacts.projects.contacts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:resource/contacts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.essentialcontactsProjectsContactsCreateParams,
    query: V1Model.essentialcontactsProjectsContactsCreateQuery,
    body: 'GoogleCloudEssentialcontactsV1Contact',
    response: { 200: 'GoogleCloudEssentialcontactsV1Contact' },
    detail: {
      tags: ['projects'],
      description: 'Adds a new contact for a resource.',
      operationId: 'essentialcontacts.projects.contacts.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:resource/contacts:compute', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.essentialcontactsProjectsContactsComputeParams,
    query: V1Model.essentialcontactsProjectsContactsComputeQuery,
    response: { 200: 'GoogleCloudEssentialcontactsV1ComputeContactsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists all contacts for the resource that are subscribed to the specified notification categories, including contacts inherited from any parent resources.',
      operationId: 'essentialcontacts.projects.contacts.compute',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:resource/contacts:sendTestMessage', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.essentialcontactsProjectsContactsSendTestMessageParams,
    query: V1Model.essentialcontactsProjectsContactsSendTestMessageQuery,
    body: 'GoogleCloudEssentialcontactsV1SendTestMessageRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Allows a contact admin to send a test message to contact to verify that it has been configured correctly.',
      operationId: 'essentialcontacts.projects.contacts.sendTestMessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
