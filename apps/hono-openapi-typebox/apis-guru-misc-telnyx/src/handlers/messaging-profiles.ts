import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
        }),
      ),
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
    validator('json', toStandardSchemaV1(CreateMessagingProfileRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UpdateMessagingProfileRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          time_frame: Type.Optional(
            Type.Union(
              [
                Type.Literal('1h'),
                Type.Literal('3h'),
                Type.Literal('24h'),
                Type.Literal('3d'),
                Type.Literal('7d'),
                Type.Literal('30d'),
              ],
              { default: '24h' },
            ),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
