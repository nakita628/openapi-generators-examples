import { Elysia } from 'elysia'
import {
  AsyncOperationStatusSchema,
  AsyncOperationStatusEnumSchema,
  ClientStringTranslationSchema,
  ClientStringWithTranslationsSchema,
  ClientStringsSchema,
  DeprecatedStringTranslationContentSchema,
  ErrorSchema,
  HrefSchema,
  LinksMetaSchema,
  MachineTranslatedStringsSchema,
  MonetarySchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
  PagingLinksMetaSchema,
  PagingMetaSchema,
  TranslationMemoryUnitSchema,
} from '../../components/schemas'
import { StringsModel } from './model'

export const strings = new Elysia()
  .model({
    AsyncOperationStatus: AsyncOperationStatusSchema,
    AsyncOperationStatusEnum: AsyncOperationStatusEnumSchema,
    ClientStringTranslation: ClientStringTranslationSchema,
    ClientStringWithTranslations: ClientStringWithTranslationsSchema,
    ClientStrings: ClientStringsSchema,
    DeprecatedStringTranslationContent: DeprecatedStringTranslationContentSchema,
    Error: ErrorSchema,
    Href: HrefSchema,
    LinksMeta: LinksMetaSchema,
    MachineTranslatedStrings: MachineTranslatedStringsSchema,
    Monetary: MonetarySchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
    PagingLinksMeta: PagingLinksMetaSchema,
    PagingMeta: PagingMetaSchema,
    TranslationMemoryUnit: TranslationMemoryUnitSchema,
  })
  .get('/strings', ({ query }) => { throw new Error('Not implemented') }, {
    query: StringsModel.getStringsQuery,
    response: { 200: 'ClientStrings' },
    detail: {
      tags: ['Strings'],
      summary: 'View account strings (translation memory)',
      description:
        'Get a list of all strings and their translations under your account, from all projects. This is your MotaWord translation memory. If you have the related permission, this endpoint will also return strings from your company account.',
      operationId: 'getStrings',
    },
  })
  .put('/strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TranslationMemoryUnit',
    response: { 200: 'OperationStatus', 400: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['Strings'],
      summary: 'Update string translation',
      description:
        'Update the translation of a string from your account strings/translation memory.',
      operationId: 'updateTranslationMemoryUnit',
    },
  })
  .post('/strings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeprecatedStringTranslationContent',
    response: { 200: 'MachineTranslatedStrings' },
    detail: {
      tags: ['Strings'],
      summary: 'Translate Strings with MT',
      description: 'Deprecated, use instant translation mechanism for continuous projects.',
      operationId: 'postStrings',
    },
  })
  .post('/strings/:languageCode/package', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StringsModel.packageUserTranslationMemoryParams,
    query: StringsModel.packageUserTranslationMemoryQuery,
    response: { 200: 'AsyncOperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Download account translation memory',
      description:
        'Package and download account translation memory in TMX format. If you have the related permission, this will also download your company translation memory.',
      operationId: 'packageUserTranslationMemory',
    },
  })
  .get('/strings/:languageCode/package/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StringsModel.packageUserTranslationMemoryForLanguageStatusParams,
    query: StringsModel.packageUserTranslationMemoryForLanguageStatusQuery,
    response: { 200: 'AsyncOperationStatus' },
    detail: {
      tags: ['Strings'],
      summary: 'Check account translation memory packaging status',
      description:
        'Check translation memory packaging status for async packaging requests, using the key returned from strings/package call.',
      operationId: 'packageUserTranslationMemoryForLanguageStatus',
    },
  })
