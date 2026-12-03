import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateOutboundVoiceProfileRequestSchema,
  UpdateOutboundVoiceProfileRequestSchema,
  ListOutboundVoiceProfilesResponseResponse,
  OutboundVoiceProfileResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[name][contains]': Type.Optional(Type.String({ examples: ['office-profile'] })),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('enabled'),
                Type.Literal('-enabled'),
                Type.Literal('created_at'),
                Type.Literal('-created_at'),
                Type.Literal('name'),
                Type.Literal('-name'),
                Type.Literal('service_plan'),
                Type.Literal('-service_plan'),
                Type.Literal('traffic_type'),
                Type.Literal('-traffic_type'),
                Type.Literal('usage_payment_method'),
                Type.Literal('-usage_payment_method'),
              ],
              { examples: ['name'], default: '-created_at' },
            ),
          ),
        }),
      ),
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
    validator('json', toStandardSchemaV1(CreateOutboundVoiceProfileRequestSchema)),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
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
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['1293384261075731499'] }) })),
    ),
    validator('json', toStandardSchemaV1(UpdateOutboundVoiceProfileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
