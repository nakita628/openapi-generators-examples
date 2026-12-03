import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AsyncOperationStatusSchema,
  ClientStringsSchema,
  DeprecatedStringTranslationContentSchema,
  ErrorSchema,
  MachineTranslatedStringsSchema,
  OperationStatusSchema,
  TranslationMemoryUnitSchema,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClientStringsSchema)),
            },
          },
          description: 'List of strings in JSON',
        },
      },
      summary: 'View account strings (translation memory)',
      tags: ['Strings'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.optionalKey(Schema.String),
          page: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Translation updated by adding new translation memory unit',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Corporate id, source language, target language, source string or target string is not provided',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Source language or target language is not found',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Something went wrong and translation unit is not updated',
        },
      },
      summary: 'Update string translation',
      tags: ['Strings'],
    }),
    validator('json', Schema.toStandardSchemaV1(TranslationMemoryUnitSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(MachineTranslatedStringsSchema)),
            },
          },
          description: 'Machine Translated Strings in JSON',
        },
      },
      summary: 'Translate Strings with MT',
      tags: ['Strings'],
    }),
    validator('json', Schema.toStandardSchemaV1(DeprecatedStringTranslationContentSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Response in TMX or async request',
        },
      },
      summary: 'Download account translation memory',
      tags: ['Strings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ languageCode: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          async: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          email: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(1n))),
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
              schema: resolver(Schema.toStandardSchemaV1(AsyncOperationStatusSchema)),
            },
          },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Check account translation memory packaging status',
      tags: ['Strings'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ languageCode: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
