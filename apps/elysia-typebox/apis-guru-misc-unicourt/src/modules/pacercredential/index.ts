import { Elysia } from 'elysia'
import {
  ExceptionSchema,
  PacerCredentialSchema,
  PacerCredentialListResponseSchema,
  PacerCredentialRequestSchema,
  SuccessSchema,
} from '../../components/schemas'
import { PacercredentialModel } from './model'

export const pacercredential = new Elysia()
  .model({
    Exception: ExceptionSchema,
    PacerCredential: PacerCredentialSchema,
    PacerCredentialListResponse: PacerCredentialListResponseSchema,
    PacerCredentialRequest: PacerCredentialRequestSchema,
    Success: SuccessSchema,
  })
  .get('/pacerCredential', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacercredentialModel.getPacerCredentialQuery,
    response: { 200: 'PacerCredentialListResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER Credential API'],
      summary: 'Get Pacer Credential List.',
      description: 'List registered PACER credentials.',
      operationId: 'getPacerCredential',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/pacerCredential', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PacerCredentialRequest',
    response: { 200: 'Success', 400: 'Exception', 429: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER Credential API'],
      summary: 'Add Pacer Credential.',
      description: 'Register PACER credentials with UniCourt.',
      operationId: 'addPacerCredential',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/pacerCredential/:pacerUserId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PacercredentialModel.getPacerCredentialByIdParams,
    response: { 200: 'PacerCredential', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER Credential API'],
      summary: 'Get Pacer Credential for a requested pacer User Id.',
      description: 'Retrieve the PACER credentials for the specified PACER username.',
      operationId: 'getPacerCredentialById',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/pacerCredential/:pacerUserId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PacercredentialModel.removePacerCredentialByIdParams,
    response: { 200: 'Success', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER Credential API'],
      summary: 'Remove Pacer credential for a specific Pacer User Id.',
      description: 'De-register the PACER credentials for the specified PACER username.',
      operationId: 'removePacerCredentialById',
      security: [{ bearerAuth: [] }],
    },
  })
