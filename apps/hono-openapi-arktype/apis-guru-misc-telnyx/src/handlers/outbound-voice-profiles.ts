import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateOutboundVoiceProfileRequestSchema,
  UpdateOutboundVoiceProfileRequestSchema,
  ListOutboundVoiceProfilesResponseResponse,
  OutboundVoiceProfileResponseResponse,
} from '../components'

export const outboundVoiceProfilesHandler = new Hono()
  .get(
    '/outbound_voice_profiles',
    describeRoute({
      description:
        'Get all outbound voice profiles belonging to the user that match the given filters.',
      operationId: 'listOutboundVoiceProfiles',
      responses: {
        '200': ListOutboundVoiceProfilesResponseResponse,
        '401': { description: 'Unauthorized' },
        '422': { description: 'Bad request' },
      },
      summary: 'Get all outbound voice profiles',
      tags: ['Outbound Voice Profiles'],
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
        'filter[name][contains]?': 'string',
        'sort?':
          "'enabled' | '-enabled' | 'created_at' | '-created_at' | 'name' | '-name' | 'service_plan' | '-service_plan' | 'traffic_type' | '-traffic_type' | 'usage_payment_method' | '-usage_payment_method'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/outbound_voice_profiles',
    describeRoute({
      description: 'Create an outbound voice profile.',
      operationId: 'createOutboundVoiceProfile',
      responses: {
        '200': OutboundVoiceProfileResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Create an outbound voice profile',
      tags: ['Outbound Voice Profiles'],
    }),
    validator('json', CreateOutboundVoiceProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/outbound_voice_profiles/:id',
    describeRoute({
      description: 'Retrieves the details of an existing outbound voice profile.',
      operationId: 'retrieveOutboundVoiceProfile',
      responses: {
        '200': OutboundVoiceProfileResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Retrieve an outbound voice profile',
      tags: ['Outbound Voice Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/outbound_voice_profiles/:id',
    describeRoute({
      description: 'Deletes an existing outbound voice profile.',
      operationId: 'deleteOutboundVoiceProfile',
      responses: {
        '200': OutboundVoiceProfileResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Delete an outbound voice profile',
      tags: ['Outbound Voice Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/outbound_voice_profiles/:id',
    describeRoute({
      description: 'Updates an existing outbound voice profile.',
      operationId: 'updateOutboundVoiceProfile',
      responses: {
        '200': OutboundVoiceProfileResponseResponse,
        '401': { description: 'Unauthorized' },
        '404': { description: 'Resource not found' },
        '422': { description: 'Bad request' },
      },
      summary: 'Updates an existing outbound voice profile.',
      tags: ['Outbound Voice Profiles'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateOutboundVoiceProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
