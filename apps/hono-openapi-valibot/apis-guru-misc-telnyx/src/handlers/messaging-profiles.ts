import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CreateMessagingProfileRequestSchema,
  UpdateMessagingProfileRequestSchema,
  GenericErrorResponseResponse,
  ListMessagingProfilePhoneNumbersResponseResponse,
  ListMessagingProfileShortCodesResponseResponse,
  ListMessagingProfilesResponseResponse,
  MessagingProfileResponseResponse,
  RetrieveMessagingProfileMetricsResponse,
} from '../components'

export const messagingProfilesHandler = new Hono()
  .get(
    '/messaging_profiles',
    describeRoute({
      operationId: 'listMessagingProfiles',
      responses: {
        '200': ListMessagingProfilesResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List messaging profiles',
      tags: ['Messaging Profiles'],
    }),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messaging_profiles',
    describeRoute({
      operationId: 'createMessagingProfile',
      responses: { '200': MessagingProfileResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Create a messaging profile',
      tags: ['Messaging Profiles'],
    }),
    validator('json', CreateMessagingProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_profiles/:id',
    describeRoute({
      operationId: 'retrieveMessagingProfile',
      responses: { '200': MessagingProfileResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Retrieve a messaging profile',
      tags: ['Messaging Profiles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messaging_profiles/:id',
    describeRoute({
      operationId: 'deleteMessagingProfile',
      responses: { '200': MessagingProfileResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Delete a messaging profile',
      tags: ['Messaging Profiles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messaging_profiles/:id',
    describeRoute({
      operationId: 'updateMessagingProfile',
      responses: { '200': MessagingProfileResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Update a messaging profile',
      tags: ['Messaging Profiles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', UpdateMessagingProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_profiles/:id/metrics',
    describeRoute({
      operationId: 'retrieveMessagingProfileDetailedMetrics',
      responses: {
        '200': RetrieveMessagingProfileMetricsResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'Retrieve messaging profile metrics',
      tags: ['Messaging Profiles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        time_frame: v.optional(v.picklist(['1h', '3h', '24h', '3d', '7d', '30d']), '24h'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_profiles/:id/phone_numbers',
    describeRoute({
      operationId: 'listMessagingProfilePhoneNumbers',
      responses: {
        '200': ListMessagingProfilePhoneNumbersResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List phone numbers associated with a messaging profile',
      tags: ['Messaging Profiles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messaging_profiles/:id/short_codes',
    describeRoute({
      operationId: 'listMessagingProfileShortCodes',
      responses: {
        '200': ListMessagingProfileShortCodesResponseResponse,
        default: GenericErrorResponseResponse,
      },
      summary: 'List short codes associated with a messaging profile',
      tags: ['Messaging Profiles'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
