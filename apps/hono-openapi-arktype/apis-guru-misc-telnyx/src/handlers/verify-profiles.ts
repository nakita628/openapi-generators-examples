import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateVerifyProfileCallRequestSchema,
  CreateVerifyProfileFlashcallRequestSchema,
  CreateVerifyProfilePSD2RequestSchema,
  CreateVerifyProfileSMSRequestSchema,
  CreateVerifyProfileWhatsappRequestSchema,
  ListVerifyProfilesResponseSchema,
  UpdateVerifyProfileCallRequestSchema,
  UpdateVerifyProfileFlashcallRequestSchema,
  UpdateVerifyProfilePSD2RequestSchema,
  UpdateVerifyProfileSMSRequestSchema,
  UpdateVerifyProfileWhatsappRequestSchema,
  VerifyProfileResponseDataWrapperSchema,
  GenericErrorResponseResponse,
} from '../components'

export const verifyProfilesHandler = new Hono()
  .get(
    '/verify_profiles',
    describeRoute({
      description: 'Gets a paginated list of Verify profiles.',
      operationId: 'listVerifyProfiles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListVerifyProfilesResponseSchema) } },
          description: 'Expected Verify profile response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'List all Verify profiles',
      tags: ['Verify'],
    }),
    validator(
      'query',
      type({
        'filter[name]?': type('string').describe('Optional filter for profile names.'),
        'page[size]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page[number]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verify_profiles',
    describeRoute({
      description: 'Creates a new Verify profile to associate verifications with.',
      operationId: 'createVerifyProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VerifyProfileResponseDataWrapperSchema) },
          },
          description: 'Expected Verify profile response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Create a Verify profile',
      tags: ['Verify'],
    }),
    validator(
      'json',
      type({
        'call?': CreateVerifyProfileCallRequestSchema,
        'flashcall?': CreateVerifyProfileFlashcallRequestSchema,
        'language?': 'string',
        name: 'string',
        'psd2?': CreateVerifyProfilePSD2RequestSchema,
        'sms?': CreateVerifyProfileSMSRequestSchema,
        'webhook_failover_url?': 'string',
        'webhook_url?': 'string',
        'whatsapp?': CreateVerifyProfileWhatsappRequestSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verify_profiles/:verify_profile_id',
    describeRoute({
      description: 'Gets a single Verify profile.',
      operationId: 'retrieveVerifyProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VerifyProfileResponseDataWrapperSchema) },
          },
          description: 'Expected Verify profile response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Retrieve a Verify profile',
      tags: ['Verify'],
    }),
    validator('param', type({ verify_profile_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/verify_profiles/:verify_profile_id',
    describeRoute({
      operationId: 'deleteVerifyProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VerifyProfileResponseDataWrapperSchema) },
          },
          description: 'Expected Verify profile response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Delete a Verify profile',
      tags: ['Verify'],
    }),
    validator('param', type({ verify_profile_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/verify_profiles/:verify_profile_id',
    describeRoute({
      operationId: 'updateVerifyProfile',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(VerifyProfileResponseDataWrapperSchema) },
          },
          description: 'Expected Verify profile response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'Update a Verify profile',
      tags: ['Verify'],
    }),
    validator('param', type({ verify_profile_id: 'string.uuid' })),
    validator(
      'json',
      type({
        'call?': UpdateVerifyProfileCallRequestSchema,
        'flashcall?': UpdateVerifyProfileFlashcallRequestSchema,
        'language?': 'string',
        'name?': 'string',
        'psd2?': UpdateVerifyProfilePSD2RequestSchema,
        'sms?': UpdateVerifyProfileSMSRequestSchema,
        'webhook_failover_url?': 'string',
        'webhook_url?': 'string',
        'whatsapp?': UpdateVerifyProfileWhatsappRequestSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
