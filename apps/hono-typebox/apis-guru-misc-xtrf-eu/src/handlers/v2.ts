import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BigDecimalDTOSchema,
  ExternalFileDtoSchema,
  FileCategorizationsDtoSchema,
  FileLinkCategorizationsDtoSchema,
  FileToUploadDtoSchema,
  FilesDtoSchema,
  JobDatesDtoSchema,
  JobStatusDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ProjectCreateDTOSchema,
  ProjectStatusDTOSchema,
  QuoteCreateDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  SmartContactsDTOSchema,
  SmartCustomFieldDTOSchema,
  SourceLanguageDTOSchema,
  SpecializationDTOSchema,
  StringDTOSchema,
  TargetLanguagesDTOSchema,
  TimeDTOSchema,
  VendorPriceProfileDTOSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/jobs/for-external-id',
    tbValidator(
      'query',
      Type.Object({
        externalProjectId: Type.Optional(Type.String()),
        externalId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/jobs/:jobId', tbValidator('param', Type.Object({ jobId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/jobs/:jobId/dates',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', JobDatesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/addExternalLink',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', ExternalFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/delivered',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/delivered/add',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', FileCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/addLink',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', FileLinkCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/upload',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedReferenceFiles',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedReferenceFiles/share',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedWorkFiles',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedWorkFiles/share',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/stopSharing',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/instructions',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/status',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', JobStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/vendor',
    tbValidator('param', Type.Object({ jobId: Type.String() })),
    tbValidator('json', VendorPriceProfileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/projects', tbValidator('json', ProjectCreateDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/projects/files/archive', tbValidator('json', FilesDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/projects/files/:fileId',
    tbValidator('param', Type.Object({ fileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/files/:fileId/download/:fileName',
    tbValidator('param', Type.Object({ fileId: Type.String(), fileName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/for-external-id/:externalProjectId',
    tbValidator('param', Type.Object({ externalProjectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/addJob',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/catToolProject',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/clientContacts',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientContacts',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', SmartContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientDeadline',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientNotes',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientReferenceNumber',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/customFields',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/customFields/:key',
    tbValidator('param', Type.Object({ projectId: Type.String(), key: Type.String() })),
    tbValidator('json', SmartCustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/files/add',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', FileCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addExternalLink',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ExternalFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addLink',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', FileLinkCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files/deliverable',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/upload',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/finance',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/payables',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/receivables',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        projectId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/internalNotes',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/jobs',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/orderDate',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/process',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/sourceLanguage',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', SourceLanguageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/specialization',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', SpecializationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/status',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', ProjectStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/targetLanguages',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', TargetLanguagesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/vendorInstructions',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/volume',
    tbValidator('param', Type.Object({ projectId: Type.String() })),
    tbValidator('json', BigDecimalDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/quotes', tbValidator('json', QuoteCreateDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/quotes/files/archive', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/quotes/files/:fileId',
    tbValidator('param', Type.Object({ fileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/files/:fileId/download/:fileName',
    tbValidator('param', Type.Object({ fileId: Type.String(), fileName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/businessDays',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', Type.Integer()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/clientContacts',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientContacts',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientNotes',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientReferenceNumber',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/customFields',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/customFields/:key',
    tbValidator('param', Type.Object({ quoteId: Type.String(), key: Type.String() })),
    tbValidator('json', SmartCustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/expectedDeliveryDate',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/files',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/files/add',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/files/upload',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/finance',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/payables',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        payableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/receivables',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    tbValidator(
      'param',
      Type.Object({
        quoteId: Type.String(),
        receivableId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/internalNotes',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/jobs',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/quoteExpiry',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/sourceLanguage',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', SourceLanguageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/specialization',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', SpecializationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/status',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', ProjectStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/targetLanguages',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', TargetLanguagesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/vendorInstructions',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/volume',
    tbValidator('param', Type.Object({ quoteId: Type.String() })),
    tbValidator('json', BigDecimalDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
