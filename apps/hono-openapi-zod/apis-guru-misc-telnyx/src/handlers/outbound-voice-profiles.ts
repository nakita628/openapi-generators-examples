import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['office-profile'] })
          .exactOptional(),
        sort: z
          .enum([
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
          ])
          .default('-created_at')
          .meta({ examples: ['name'] })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) })),
    validator('json', UpdateOutboundVoiceProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
