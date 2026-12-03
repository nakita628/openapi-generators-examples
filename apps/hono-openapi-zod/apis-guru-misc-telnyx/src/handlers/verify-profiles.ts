import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'filter[name]': z
          .string()
          .meta({ description: 'Optional filter for profile names.' })
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        call: CreateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: CreateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z.string().meta({ examples: ['Test Profile'] }),
        psd2: CreateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: CreateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: CreateVerifyProfileWhatsappRequestSchema.exactOptional(),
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
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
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
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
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
      z.object({
        verify_profile_id: z.uuid().meta({ examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        call: UpdateVerifyProfileCallRequestSchema.exactOptional(),
        flashcall: UpdateVerifyProfileFlashcallRequestSchema.exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en-US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Test Profile'] })
          .exactOptional(),
        psd2: UpdateVerifyProfilePSD2RequestSchema.exactOptional(),
        sms: UpdateVerifyProfileSMSRequestSchema.exactOptional(),
        webhook_failover_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook/failover'] })
          .exactOptional(),
        webhook_url: z
          .string()
          .meta({ examples: ['http://example.com/webhook'] })
          .exactOptional(),
        whatsapp: UpdateVerifyProfileWhatsappRequestSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
