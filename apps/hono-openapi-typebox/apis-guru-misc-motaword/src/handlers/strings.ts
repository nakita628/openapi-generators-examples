import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AsyncOperationStatusSchema,
  ClientStringsSchema,
  DeprecatedStringTranslationContentSchema,
  ErrorSchema,
  MachineTranslatedStringsSchema,
  OperationStatusSchema,
  TranslationMemoryUnitSchema,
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

export const stringsHandler = new Hono()
  .get(
    '/strings',
    describeRoute({
      description:
        'Get a list of all strings and their translations under your account, from all projects. This is your MotaWord translation memory. If you have the related permission, this endpoint will also return strings from your company account.',
      operationId: 'getStrings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientStringsSchema)) },
          },
          description: 'List of strings in JSON',
        },
      },
      summary: 'View account strings (translation memory)',
      tags: ['Strings'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          source_language: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
  .put(
    '/strings',
    describeRoute({
      description:
        'Update the translation of a string from your account strings/translation memory.',
      operationId: 'updateTranslationMemoryUnit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationStatusSchema)) },
          },
          description: 'Translation updated by adding new translation memory unit',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description:
            'Corporate id, source language, target language, source string or target string is not provided',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Source language or target language is not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Something went wrong and translation unit is not updated',
        },
      },
      summary: 'Update string translation',
      tags: ['Strings'],
    }),
    validator('json', toStandardSchemaV1(TranslationMemoryUnitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/strings',
    describeRoute({
      deprecated: true,
      description: 'Deprecated, use instant translation mechanism for continuous projects.',
      operationId: 'postStrings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MachineTranslatedStringsSchema)),
            },
          },
          description: 'Machine Translated Strings in JSON',
        },
      },
      summary: 'Translate Strings with MT',
      tags: ['Strings'],
    }),
    validator('json', toStandardSchemaV1(DeprecatedStringTranslationContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/strings/:languageCode/package',
    describeRoute({
      description:
        'Package and download account translation memory in TMX format. If you have the related permission, this will also download your company translation memory.',
      operationId: 'packageUserTranslationMemory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Response in TMX or async request',
        },
      },
      summary: 'Download account translation memory',
      tags: ['Strings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ languageCode: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          async: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          email: Type.Optional(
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
  .get(
    '/strings/:languageCode/package/status',
    describeRoute({
      description:
        'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
      operationId: 'packageUserTranslationMemoryForLanguageStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
          },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Check account translation memory packaging status',
      tags: ['Strings'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ languageCode: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ async_request_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
