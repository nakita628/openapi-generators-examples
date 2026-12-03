import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(ClientStringsSchema) } },
          description: 'List of strings in JSON',
        },
      },
      summary: 'View account strings (translation memory)',
      tags: ['Strings'],
    }),
    validator(
      'query',
      z.object({
        source_language: z.string().exactOptional(),
        page: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(OperationStatusSchema) } },
          description: 'Translation updated by adding new translation memory unit',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description:
            'Corporate id, source language, target language, source string or target string is not provided',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Source language or target language is not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Something went wrong and translation unit is not updated',
        },
      },
      summary: 'Update string translation',
      tags: ['Strings'],
    }),
    validator('json', TranslationMemoryUnitSchema),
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
          content: { 'application/json': { schema: resolver(MachineTranslatedStringsSchema) } },
          description: 'Machine Translated Strings in JSON',
        },
      },
      summary: 'Translate Strings with MT',
      tags: ['Strings'],
    }),
    validator('json', DeprecatedStringTranslationContentSchema),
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
            'application/json': { schema: resolver(AsyncOperationStatusSchema) },
            'application/xml': { schema: resolver(z.file()) },
          },
          description: 'Response in TMX or async request',
        },
      },
      summary: 'Download account translation memory',
      tags: ['Strings'],
    }),
    validator('param', z.object({ languageCode: z.string() })),
    validator(
      'query',
      z.object({
        async: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        email: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(AsyncOperationStatusSchema) } },
          description: 'Async operation status. Use the key to query status of this operation.',
        },
      },
      summary: 'Check account translation memory packaging status',
      tags: ['Strings'],
    }),
    validator('param', z.object({ languageCode: z.string() })),
    validator('query', z.object({ async_request_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
