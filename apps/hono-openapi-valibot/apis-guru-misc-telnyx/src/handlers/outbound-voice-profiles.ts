import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        'filter[name][contains]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['office-profile'] })),
        ),
        sort: v.pipe(
          v.optional(
            v.picklist([
              'enabled',
              '-enabled',
              'created_at',
              '-created_at',
              'name',
              '-name',
              'service_plan',
              '-service_plan',
              'traffic_type',
              '-traffic_type',
              'usage_payment_method',
              '-usage_payment_method',
            ]),
            '-created_at',
          ),
          v.metadata({ examples: ['name'] }),
        ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }),
    ),
    validator('json', UpdateOutboundVoiceProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
