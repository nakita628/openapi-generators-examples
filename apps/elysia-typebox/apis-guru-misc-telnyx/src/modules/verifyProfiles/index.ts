import { Elysia } from 'elysia'
import {
  CreateVerifyProfileCallRequestSchema,
  CreateVerifyProfileFlashcallRequestSchema,
  CreateVerifyProfilePSD2RequestSchema,
  CreateVerifyProfileSMSRequestSchema,
  CreateVerifyProfileWhatsappRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  ListVerifyProfilesResponseSchema,
  MetaSchema,
  UpdateVerifyProfileCallRequestSchema,
  UpdateVerifyProfileFlashcallRequestSchema,
  UpdateVerifyProfilePSD2RequestSchema,
  UpdateVerifyProfileSMSRequestSchema,
  UpdateVerifyProfileWhatsappRequestSchema,
  VerificationProfileRecordTypeSchema,
  VerifyProfileCallResponseSchema,
  VerifyProfileFlashcallResponseSchema,
  VerifyProfilePSD2ResponseSchema,
  VerifyProfileResponseSchema,
  VerifyProfileResponseDataWrapperSchema,
  VerifyProfileSMSResponseSchema,
  VerifyProfileWhatsappResponseSchema,
} from '../../components/schemas'
import { VerifyProfilesModel } from './model'

export const verifyProfiles = new Elysia()
  .model({
    CreateVerifyProfileCallRequest: CreateVerifyProfileCallRequestSchema,
    CreateVerifyProfileFlashcallRequest: CreateVerifyProfileFlashcallRequestSchema,
    CreateVerifyProfilePSD2Request: CreateVerifyProfilePSD2RequestSchema,
    CreateVerifyProfileSMSRequest: CreateVerifyProfileSMSRequestSchema,
    CreateVerifyProfileWhatsappRequest: CreateVerifyProfileWhatsappRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    ListVerifyProfilesResponse: ListVerifyProfilesResponseSchema,
    Meta: MetaSchema,
    UpdateVerifyProfileCallRequest: UpdateVerifyProfileCallRequestSchema,
    UpdateVerifyProfileFlashcallRequest: UpdateVerifyProfileFlashcallRequestSchema,
    UpdateVerifyProfilePSD2Request: UpdateVerifyProfilePSD2RequestSchema,
    UpdateVerifyProfileSMSRequest: UpdateVerifyProfileSMSRequestSchema,
    UpdateVerifyProfileWhatsappRequest: UpdateVerifyProfileWhatsappRequestSchema,
    VerificationProfileRecordType: VerificationProfileRecordTypeSchema,
    VerifyProfileCallResponse: VerifyProfileCallResponseSchema,
    VerifyProfileFlashcallResponse: VerifyProfileFlashcallResponseSchema,
    VerifyProfilePSD2Response: VerifyProfilePSD2ResponseSchema,
    VerifyProfileResponse: VerifyProfileResponseSchema,
    VerifyProfileResponseDataWrapper: VerifyProfileResponseDataWrapperSchema,
    VerifyProfileSMSResponse: VerifyProfileSMSResponseSchema,
    VerifyProfileWhatsappResponse: VerifyProfileWhatsappResponseSchema,
  })
  .get('/verify_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: VerifyProfilesModel.listVerifyProfilesQuery,
    response: { 200: 'ListVerifyProfilesResponse', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'List all Verify profiles',
      description: 'Gets a paginated list of Verify profiles.',
      operationId: 'listVerifyProfiles',
    },
  })
  .post('/verify_profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: VerifyProfilesModel.createVerifyProfileBody,
    response: { 200: 'VerifyProfileResponseDataWrapper', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Create a Verify profile',
      description: 'Creates a new Verify profile to associate verifications with.',
      operationId: 'createVerifyProfile',
    },
  })
  .get('/verify_profiles/:verify_profile_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerifyProfilesModel.retrieveVerifyProfileParams,
    response: { 200: 'VerifyProfileResponseDataWrapper', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Retrieve a Verify profile',
      description: 'Gets a single Verify profile.',
      operationId: 'retrieveVerifyProfile',
    },
  })
  .delete('/verify_profiles/:verify_profile_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerifyProfilesModel.deleteVerifyProfileParams,
    response: { 200: 'VerifyProfileResponseDataWrapper', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Delete a Verify profile',
      operationId: 'deleteVerifyProfile',
    },
  })
  .patch('/verify_profiles/:verify_profile_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VerifyProfilesModel.updateVerifyProfileParams,
    body: VerifyProfilesModel.updateVerifyProfileBody,
    response: { 200: 'VerifyProfileResponseDataWrapper', 400: 'Errors' },
    detail: {
      tags: ['Verify'],
      summary: 'Update a Verify profile',
      operationId: 'updateVerifyProfile',
    },
  })
