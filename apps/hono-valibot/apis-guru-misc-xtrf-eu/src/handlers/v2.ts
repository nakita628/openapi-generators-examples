import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(v.object({ externalProjectId: v.string(), externalId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/jobs/:jobId', sValidator('param', v.object({ jobId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/jobs/:jobId/dates',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', JobDatesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/addExternalLink',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', ExternalFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/delivered',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/delivered/add',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', FileCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/addLink',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', FileLinkCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/upload',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedReferenceFiles',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedReferenceFiles/share',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedWorkFiles',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedWorkFiles/share',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/stopSharing',
    sValidator('param', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/instructions',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/status',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', JobStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/vendor',
    sValidator('param', v.object({ jobId: v.string() })),
    sValidator('json', VendorPriceProfileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/projects', sValidator('json', ProjectCreateDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/projects/files/archive', sValidator('json', FilesDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/projects/files/:fileId',
    sValidator('param', v.object({ fileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/files/:fileId/download/:fileName',
    sValidator('param', v.object({ fileId: v.string(), fileName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/for-external-id/:externalProjectId',
    sValidator('param', v.object({ externalProjectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/addJob',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/catToolProject',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/clientContacts',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientContacts',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', SmartContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientDeadline',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientNotes',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientReferenceNumber',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/customFields',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/customFields/:key',
    sValidator('param', v.object({ projectId: v.string(), key: v.string() })),
    sValidator('json', SmartCustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/files/add',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', FileCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addExternalLink',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', ExternalFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addLink',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', FileLinkCategorizationsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files/deliverable',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/upload',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/finance',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/payables',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/receivables',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      v.object({
        projectId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/internalNotes',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/jobs',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/orderDate',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/process',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/sourceLanguage',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', SourceLanguageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/specialization',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', SpecializationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/status',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', ProjectStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/targetLanguages',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', TargetLanguagesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/vendorInstructions',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/volume',
    sValidator('param', v.object({ projectId: v.string() })),
    sValidator('json', BigDecimalDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/quotes', sValidator('json', QuoteCreateDTOSchema), (c) => { throw new Error('Not implemented') })
  .post('/v2/quotes/files/archive', (c) => { throw new Error('Not implemented') })
  .get('/v2/quotes/files/:fileId', sValidator('param', v.object({ fileId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/quotes/files/:fileId/download/:fileName',
    sValidator('param', v.object({ fileId: v.string(), fileName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/quotes/:quoteId', sValidator('param', v.object({ quoteId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/quotes/:quoteId/businessDays',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator(
      'json',
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/clientContacts',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientContacts',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientNotes',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientReferenceNumber',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/customFields',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/customFields/:key',
    sValidator('param', v.object({ quoteId: v.string(), key: v.string() })),
    sValidator('json', SmartCustomFieldDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/expectedDeliveryDate',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/files',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/files/add',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/files/upload',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('form', FileToUploadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/finance',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/payables',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/receivables',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/internalNotes',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/jobs',
    sValidator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/quoteExpiry',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', TimeDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/sourceLanguage',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', SourceLanguageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/specialization',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', SpecializationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/status',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', ProjectStatusDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/targetLanguages',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', TargetLanguagesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/vendorInstructions',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/volume',
    sValidator('param', v.object({ quoteId: v.string() })),
    sValidator('json', BigDecimalDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
