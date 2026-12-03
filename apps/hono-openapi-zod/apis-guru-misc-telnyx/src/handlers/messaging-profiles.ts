import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        time_frame: z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h').exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
