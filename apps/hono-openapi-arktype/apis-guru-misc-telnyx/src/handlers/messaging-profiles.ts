import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'time_frame?': "'1h' | '3h' | '24h' | '3d' | '7d' | '30d'" })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
