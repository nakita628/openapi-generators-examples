import { Elysia, t } from 'elysia'
import {
  ApiKeySchema,
  ApiSecretSchema,
  ApplicationSchema,
  ApplicationCreatedSchema,
  ApplicationsSchema,
  KeysSchema,
  KeysWithPrivateKeySchema,
  LinksSchema,
  MessagesSchema,
  VoiceSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    ApiSecret: ApiSecretSchema,
    Application: ApplicationSchema,
    ApplicationCreated: ApplicationCreatedSchema,
    Applications: ApplicationsSchema,
    Keys: KeysSchema,
    KeysWithPrivateKey: KeysWithPrivateKeySchema,
    Links: LinksSchema,
    Messages: MessagesSchema,
    Voice: VoiceSchema,
  })
  .get('/', ({ query }) => { throw new Error('Not implemented') }, {
    query: RootModel.retrieveApplicationsQuery,
    response: { 200: 'Applications' },
    detail: {
      tags: [],
      summary: 'Retrieve all Applications',
      description:
        'You use a `GET` request to retrieve details of all applications associated with your account.',
      operationId: 'retrieveApplications',
    },
  })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: RootModel.createApplicationBody,
    response: { 201: 'ApplicationCreated' },
    detail: {
      tags: [],
      summary: 'Create Application',
      description: 'You use a `POST` request to create a new application.',
      operationId: 'createApplication',
    },
  })
  .get('/:app_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.retrieveApplicationParams,
    query: RootModel.retrieveApplicationQuery,
    response: { 200: 'Application' },
    detail: {
      tags: [],
      summary: 'Retrieve Application',
      description: 'You use a `GET` request to retrieve details about a single application.',
      operationId: 'retrieveApplication',
    },
  })
  .put('/:app_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RootModel.updateApplicationParams,
    body: RootModel.updateApplicationBody,
    response: { 200: 'Application' },
    detail: {
      tags: [],
      summary: 'Update Application',
      description: 'You use a `PUT` request to update an existing application.',
      operationId: 'updateApplication',
    },
  })
  .delete('/:app_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.deleteApplicationParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      summary: 'Destroy Application',
      description: 'You use a `DELETE` request to delete a single application.',
      operationId: 'deleteApplication',
    },
  })
