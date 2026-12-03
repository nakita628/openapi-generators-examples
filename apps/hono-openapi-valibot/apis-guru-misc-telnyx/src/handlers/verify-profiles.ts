import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'filter[name]': v.optional(
          v.pipe(v.string(), v.description('Optional filter for profile names.')),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
      v.object({
        call: v.optional(CreateVerifyProfileCallRequestSchema),
        flashcall: v.optional(CreateVerifyProfileFlashcallRequestSchema),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] })),
        psd2: v.optional(CreateVerifyProfilePSD2RequestSchema),
        sms: v.optional(CreateVerifyProfileSMSRequestSchema),
        webhook_failover_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook/failover'] })),
        ),
        webhook_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
        ),
        whatsapp: v.optional(CreateVerifyProfileWhatsappRequestSchema),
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
    validator(
      'param',
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        verify_profile_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          call: UpdateVerifyProfileCallRequestSchema,
          flashcall: UpdateVerifyProfileFlashcallRequestSchema,
          language: v.pipe(v.string(), v.metadata({ examples: ['en-US'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Test Profile'] })),
          psd2: UpdateVerifyProfilePSD2RequestSchema,
          sms: UpdateVerifyProfileSMSRequestSchema,
          webhook_failover_url: v.pipe(
            v.string(),
            v.metadata({ examples: ['http://example.com/webhook/failover'] }),
          ),
          webhook_url: v.pipe(v.string(), v.metadata({ examples: ['http://example.com/webhook'] })),
          whatsapp: UpdateVerifyProfileWhatsappRequestSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
