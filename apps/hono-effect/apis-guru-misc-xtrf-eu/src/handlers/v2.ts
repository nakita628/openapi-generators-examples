import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalProjectId: Schema.optionalKey(Schema.String),
          externalId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/dates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(JobDatesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/addExternalLink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ExternalFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/delivered',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/delivered/add',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FileCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/addLink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FileLinkCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(FileToUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedReferenceFiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedReferenceFiles/share',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedWorkFiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedWorkFiles/share',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/stopSharing',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/instructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(JobStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/vendor',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VendorPriceProfileDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects',
    sValidator('json', Schema.toStandardSchemaV1(ProjectCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/files/archive',
    sValidator('json', Schema.toStandardSchemaV1(FilesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/files/:fileId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/files/:fileId/download/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String, fileName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/for-external-id/:externalProjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ externalProjectId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/addJob',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/catToolProject',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/clientContacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientContacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SmartContactsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientDeadline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientNotes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientReferenceNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/customFields/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SmartCustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/files/add',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FileCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addExternalLink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ExternalFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addLink',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FileLinkCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files/deliverable',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(FileToUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/finance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/payables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PayableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/receivables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/internalNotes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/jobs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/orderDate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/process',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/sourceLanguage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SourceLanguageDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/specialization',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SpecializationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/targetLanguages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TargetLanguagesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/vendorInstructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/volume',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BigDecimalDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes',
    sValidator('json', Schema.toStandardSchemaV1(QuoteCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/quotes/files/archive', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/quotes/files/:fileId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/files/:fileId/download/:fileName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String, fileName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/businessDays',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32()))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/clientContacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientContacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientNotes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientReferenceNumber',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/customFields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/customFields/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String, key: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SmartCustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/expectedDeliveryDate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/files/add',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/files/upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('form', Schema.toStandardSchemaV1(FileToUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/finance',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/payables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PayableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          payableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/receivables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReceivableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          receivableId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/internalNotes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/jobs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/quoteExpiry',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/sourceLanguage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SourceLanguageDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/specialization',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SpecializationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ProjectStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/targetLanguages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TargetLanguagesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/vendorInstructions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/volume',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BigDecimalDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
