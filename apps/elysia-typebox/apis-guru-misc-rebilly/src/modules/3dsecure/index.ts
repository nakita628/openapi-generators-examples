import { Elysia } from 'elysia'
import {
  BlankProblemSchema,
  CurrencyCodeSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ThreeDSecureSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { _3dsecureModel } from './model'

export const _3dsecure = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CurrencyCode: CurrencyCodeSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ThreeDSecure: ThreeDSecureSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/3dsecure', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: _3dsecureModel.Get3DSecureCollectionQuery,
    headers: _3dsecureModel.Get3DSecureCollectionHeaders,
    response: { 200: _3dsecureModel.Get3DSecureCollectionResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['3D Secure'],
      summary: 'Retrieve a list of ThreeDSecure entries',
      operationId: 'Get3DSecureCollection',
    },
  })
  .post('/3dsecure', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: _3dsecureModel.Post3DSecureHeaders,
    body: 'ThreeDSecure',
    response: { 201: 'ThreeDSecure', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['3D Secure'],
      summary: 'Create a ThreeDSecure entry',
      description: 'Create a ThreeDSecure entry.\n',
      operationId: 'Post3DSecure',
    },
  })
  .get('/3dsecure/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: _3dsecureModel.Get3DSecureParams,
    headers: _3dsecureModel.Get3DSecureHeaders,
    response: { 200: 'ThreeDSecure', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['3D Secure'],
      summary: 'Retrieve a ThreeDSecure entry',
      description: 'Retrieve a ThreeDSecure entry with specified identifier string.\n',
      operationId: 'Get3DSecure',
    },
  })
