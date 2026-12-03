import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'query',
      z.object({
        externalProjectId: z.string().exactOptional(),
        externalId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/jobs/:jobId', sValidator('param', z.object({ jobId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/jobs/:jobId/dates',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', JobDatesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/addExternalLink',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', ExternalFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/delivered',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/delivered/add',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', FileCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/addLink',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', FileLinkCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/upload',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedReferenceFiles',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedReferenceFiles/share',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedWorkFiles',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedWorkFiles/share',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/stopSharing',
    sValidator('param', z.object({ jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/instructions',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/status',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', JobStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/vendor',
    sValidator('param', z.object({ jobId: z.string() })),
    sValidator('json', VendorPriceProfileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/projects', sValidator('json', ProjectCreateDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/projects/files/archive', sValidator('json', FilesDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/projects/files/:fileId',
    sValidator('param', z.object({ fileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/files/:fileId/download/:fileName',
    sValidator('param', z.object({ fileId: z.string(), fileName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/for-external-id/:externalProjectId',
    sValidator('param', z.object({ externalProjectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/addJob',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/catToolProject',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/clientContacts',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientContacts',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', SmartContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientDeadline',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientNotes',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientReferenceNumber',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/customFields',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/customFields/:key',
    sValidator('param', z.object({ projectId: z.string(), key: z.string() })),
    sValidator('json', SmartCustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/files/add',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', FileCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addExternalLink',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ExternalFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addLink',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', FileLinkCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files/deliverable',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/upload',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/finance',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/payables',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/receivables',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ projectId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/internalNotes',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/jobs',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/orderDate',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/process',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/sourceLanguage',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', SourceLanguageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/specialization',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', SpecializationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/status',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', ProjectStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/targetLanguages',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', TargetLanguagesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/vendorInstructions',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/volume',
    sValidator('param', z.object({ projectId: z.string() })),
    sValidator('json', BigDecimalDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/quotes', sValidator('json', QuoteCreateDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/quotes/files/archive', (c) => { throw new Error('Not implemented') })
  .get('/v2/quotes/files/:fileId', sValidator('param', z.object({ fileId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/quotes/files/:fileId/download/:fileName',
    sValidator('param', z.object({ fileId: z.string(), fileName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/quotes/:quoteId', sValidator('param', z.object({ quoteId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/quotes/:quoteId/businessDays',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', z.int32()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/clientContacts',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientContacts',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientNotes',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientReferenceNumber',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/customFields',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/customFields/:key',
    sValidator('param', z.object({ quoteId: z.string(), key: z.string() })),
    sValidator('json', SmartCustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/expectedDeliveryDate',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/files',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/files/add',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/files/upload',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/finance',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/payables',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), payableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/receivables',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      z.object({ quoteId: z.string(), receivableId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/internalNotes',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/jobs',
    sValidator('param', z.object({ quoteId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/quoteExpiry',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/sourceLanguage',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', SourceLanguageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/specialization',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', SpecializationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/status',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', ProjectStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/targetLanguages',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', TargetLanguagesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/vendorInstructions',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/volume',
    sValidator('param', z.object({ quoteId: z.string() })),
    sValidator('json', BigDecimalDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
