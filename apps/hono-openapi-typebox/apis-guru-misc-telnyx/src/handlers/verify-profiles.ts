import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const verifyProfilesHandler = new Hono()
  .get(
    '/verify_profiles',
    describeRoute({
      description: 'Gets a paginated list of Verify profiles.',
      operationId: 'listVerifyProfiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListVerifyProfilesResponseSchema)),
            },
          },
          description: 'Expected Verify profile response to a valid request.',
        },
        '400': GenericErrorResponseResponse,
      },
      summary: 'List all Verify profiles',
      tags: ['Verify'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'filter[name]': Type.Optional(
            Type.String({ description: 'Optional filter for profile names.' }),
          ),
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[number]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/verify_profiles',
    describeRoute({
      description: 'Creates a new Verify profile to associate verifications with.',
      operationId: 'createVerifyProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(VerifyProfileResponseDataWrapperSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          call: Type.Optional(CreateVerifyProfileCallRequestSchema),
          flashcall: Type.Optional(CreateVerifyProfileFlashcallRequestSchema),
          language: Type.Optional(Type.String({ examples: ['en-US'] })),
          name: Type.String({ examples: ['Test Profile'] }),
          psd2: Type.Optional(CreateVerifyProfilePSD2RequestSchema),
          sms: Type.Optional(CreateVerifyProfileSMSRequestSchema),
          webhook_failover_url: Type.Optional(
            Type.String({ examples: ['http://example.com/webhook/failover'] }),
          ),
          webhook_url: Type.Optional(Type.String({ examples: ['http://example.com/webhook'] })),
          whatsapp: Type.Optional(CreateVerifyProfileWhatsappRequestSchema),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(VerifyProfileResponseDataWrapperSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          verify_profile_id: Type.String({
            format: 'uuid',
            examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(VerifyProfileResponseDataWrapperSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          verify_profile_id: Type.String({
            format: 'uuid',
            examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
          }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(VerifyProfileResponseDataWrapperSchema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          verify_profile_id: Type.String({
            format: 'uuid',
            examples: ['12ade33a-21c0-473b-b055-b3c836e1c292'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          call: Type.Optional(UpdateVerifyProfileCallRequestSchema),
          flashcall: Type.Optional(UpdateVerifyProfileFlashcallRequestSchema),
          language: Type.Optional(Type.String({ examples: ['en-US'] })),
          name: Type.Optional(Type.String({ examples: ['Test Profile'] })),
          psd2: Type.Optional(UpdateVerifyProfilePSD2RequestSchema),
          sms: Type.Optional(UpdateVerifyProfileSMSRequestSchema),
          webhook_failover_url: Type.Optional(
            Type.String({ examples: ['http://example.com/webhook/failover'] }),
          ),
          webhook_url: Type.Optional(Type.String({ examples: ['http://example.com/webhook'] })),
          whatsapp: Type.Optional(UpdateVerifyProfileWhatsappRequestSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
