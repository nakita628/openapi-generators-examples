import { Elysia } from 'elysia'
import {
  AdmissionRuleSchema,
  AdmissionWhitelistPatternSchema,
  AttestorSchema,
  AttestorPublicKeySchema,
  EmptySchema,
  ListAttestorsResponseSchema,
  PkixPublicKeySchema,
  PolicySchema,
  UserOwnedDrydockNoteSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AdmissionRule: AdmissionRuleSchema,
    AdmissionWhitelistPattern: AdmissionWhitelistPatternSchema,
    Attestor: AttestorSchema,
    AttestorPublicKey: AttestorPublicKeySchema,
    Empty: EmptySchema,
    ListAttestorsResponse: ListAttestorsResponseSchema,
    PkixPublicKey: PkixPublicKeySchema,
    Policy: PolicySchema,
    UserOwnedDrydockNote: UserOwnedDrydockNoteSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.binaryauthorizationSystempolicyGetPolicyParams,
    query: V1beta1Model.binaryauthorizationSystempolicyGetPolicyQuery,
    response: { 200: 'Policy' },
    detail: {
      tags: ['systempolicy'],
      description: 'Gets the current system policy in the specified location.',
      operationId: 'binaryauthorization.systempolicy.getPolicy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.binaryauthorizationProjectsAttestorsUpdateParams,
    query: V1beta1Model.binaryauthorizationProjectsAttestorsUpdateQuery,
    body: 'Attestor',
    response: { 200: 'Attestor' },
    detail: {
      tags: ['projects'],
      description: 'Updates an attestor. Returns NOT_FOUND if the attestor does not exist.',
      operationId: 'binaryauthorization.projects.attestors.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.binaryauthorizationProjectsAttestorsDeleteParams,
    query: V1beta1Model.binaryauthorizationProjectsAttestorsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes an attestor. Returns NOT_FOUND if the attestor does not exist.',
      operationId: 'binaryauthorization.projects.attestors.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/attestors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.binaryauthorizationProjectsAttestorsListParams,
    query: V1beta1Model.binaryauthorizationProjectsAttestorsListQuery,
    response: { 200: 'ListAttestorsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists attestors. Returns INVALID_ARGUMENT if the project does not exist.',
      operationId: 'binaryauthorization.projects.attestors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/attestors', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.binaryauthorizationProjectsAttestorsCreateParams,
    query: V1beta1Model.binaryauthorizationProjectsAttestorsCreateQuery,
    body: 'Attestor',
    response: { 200: 'Attestor' },
    detail: {
      tags: ['projects'],
      description:
        'Creates an attestor, and returns a copy of the new attestor. Returns NOT_FOUND if the project does not exist, INVALID_ARGUMENT if the request is malformed, ALREADY_EXISTS if the attestor already exists.',
      operationId: 'binaryauthorization.projects.attestors.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
