import { Elysia, t } from 'elysia'
import {
  BigDecimalDTOSchema,
  ChargeLanguageCombinationDTOSchema,
  ExternalFileDtoSchema,
  FileCategorizationDtoSchema,
  FileCategorizationsDtoSchema,
  FileDTOSchema,
  FileLinkCategorizationDtoSchema,
  FileLinkCategorizationsDtoSchema,
  FilesDtoSchema,
  JobDatesDtoSchema,
  JobStatusDTOSchema,
  LanguageCombinationDtoSchema,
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
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    BigDecimalDTO: BigDecimalDTOSchema,
    ChargeLanguageCombinationDTO: ChargeLanguageCombinationDTOSchema,
    ExternalFileDto: ExternalFileDtoSchema,
    FileCategorizationDto: FileCategorizationDtoSchema,
    FileCategorizationsDto: FileCategorizationsDtoSchema,
    FileDTO: FileDTOSchema,
    FileLinkCategorizationDto: FileLinkCategorizationDtoSchema,
    FileLinkCategorizationsDto: FileLinkCategorizationsDtoSchema,
    FilesDto: FilesDtoSchema,
    JobDatesDto: JobDatesDtoSchema,
    JobStatusDTO: JobStatusDTOSchema,
    LanguageCombinationDto: LanguageCombinationDtoSchema,
    PayableCreateDTO: PayableCreateDTOSchema,
    PayableDTO: PayableDTOSchema,
    ProjectCreateDTO: ProjectCreateDTOSchema,
    ProjectStatusDTO: ProjectStatusDTOSchema,
    QuoteCreateDTO: QuoteCreateDTOSchema,
    ReceivableCreateDTO: ReceivableCreateDTOSchema,
    ReceivableDTO: ReceivableDTOSchema,
    SmartContactsDTO: SmartContactsDTOSchema,
    SmartCustomFieldDTO: SmartCustomFieldDTOSchema,
    SourceLanguageDTO: SourceLanguageDTOSchema,
    SpecializationDTO: SpecializationDTOSchema,
    StringDTO: StringDTOSchema,
    TargetLanguagesDTO: TargetLanguagesDTOSchema,
    TimeDTO: TimeDTOSchema,
    VendorPriceProfileDTO: VendorPriceProfileDTOSchema,
  })
  .get('/v2/jobs/for-external-id', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2Model.getByExternalIdQuery,
    response: { default: t.Void() },
    detail: { tags: ['Jobs (Smart)(v2)'], operationId: 'getByExternalId' },
  })
  .get('/v2/jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFileById_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns details for a job.',
      description: 'Returns details for a job.',
      operationId: 'getFileById_1',
    },
  })
  .put('/v2/jobs/:jobId/dates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.changeDatesParams,
    body: 'JobDatesDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Updates dates of a given job.',
      description: 'Updates dates of a given job.',
      operationId: 'changeDates',
    },
  })
  .post('/v2/jobs/:jobId/files/addExternalLink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addExternalFileLinkParams,
    body: 'ExternalFileDto',
    response: { default: t.Void() },
    detail: { tags: ['Jobs (Smart)(v2)'], operationId: 'addExternalFileLink' },
  })
  .get('/v2/jobs/:jobId/files/delivered', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDeliveredFilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns list of files delivered in the job.',
      description: 'Returns list of files delivered in the job.',
      operationId: 'getDeliveredFiles',
    },
  })
  .put('/v2/jobs/:jobId/files/delivered/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addFilesParams,
    body: 'FileCategorizationsDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Adds files to the project as delivered in the job.',
      description:
        'Adds files to the project as delivered in the job. The files have to be uploaded beforehand (see "POST /jobs/{jobId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFiles',
    },
  })
  .post('/v2/jobs/:jobId/files/delivered/addLink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addFileLinksParams,
    body: 'FileLinkCategorizationsDto',
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Adds file link to the project as a link delivered in the job.',
      description:
        'Adds file link to the project as a link delivered in the job. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFileLinks',
    },
  })
  .post('/v2/jobs/:jobId/files/delivered/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.uploadFile_1Params,
    body: V2Model.uploadFile_1Body,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Uploads file to the project as a file delivered in the job.',
      description:
        'Uploads file to the project as a file delivered in the job. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /jobs/{jobId}/files/add" operation).',
      operationId: 'uploadFile_1',
    },
  })
  .get('/v2/jobs/:jobId/files/sharedReferenceFiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSharedReferenceFilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns list of files shared with the job as Reference Files.',
      description: 'Returns list of files shared with the job as Reference Files.',
      operationId: 'getSharedReferenceFiles',
    },
  })
  .put('/v2/jobs/:jobId/files/sharedReferenceFiles/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.shareAsReferenceFilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Shares selected files as Reference Files with a job in a project.',
      description:
        'Shares selected files as Reference Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Work File, it will now be shared as Reference File (and not as Work File).',
      operationId: 'shareAsReferenceFiles',
    },
  })
  .get('/v2/jobs/:jobId/files/sharedWorkFiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getSharedWorkFilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Returns list of files shared with the job as Work Files.',
      description: 'Returns list of files shared with the job as Work Files.',
      operationId: 'getSharedWorkFiles',
    },
  })
  .put('/v2/jobs/:jobId/files/sharedWorkFiles/share', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.shareAsWorkFilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Shares selected files as Work Files with a job in a project.',
      description:
        'Shares selected files as Work Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Reference File, it will now be shared as Work File (and not as Reference File).',
      operationId: 'shareAsWorkFiles',
    },
  })
  .put('/v2/jobs/:jobId/files/stopSharing', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.stopSharingParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Stops sharing selected files with a job in a project.',
      description:
        'Stops sharing selected files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were not shared with the job.',
      operationId: 'stopSharing',
    },
  })
  .put('/v2/jobs/:jobId/instructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateInstructions_4Params,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Updates instructions for a job.',
      description:
        'Updates instructions for a job. See also "PUT /projects/{projectId}/vendorInstructions" and "PUT /quotes/{quoteId}/vendorInstructions" for updating instructions for all jobs in a project or quote.',
      operationId: 'updateInstructions_4',
    },
  })
  .put('/v2/jobs/:jobId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.changeStatus_1Params,
    body: 'JobStatusDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
      operationId: 'changeStatus_1',
    },
  })
  .put('/v2/jobs/:jobId/vendor', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.assignVendor_1Params,
    body: 'VendorPriceProfileDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Jobs (Smart)(v2)'],
      summary: 'Assigns vendor to a job in a project.',
      description: 'Assigns vendor to a job in a project.',
      operationId: 'assignVendor_1',
    },
  })
  .post('/v2/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProjectCreateDTO',
    response: { 201: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Creates a new Smart Project.',
      description:
        'Creates a new Smart Project. If the specified service ID refers to Classic Project, 400 Bad Request is returned instead.',
      operationId: 'create_6',
    },
  })
  .post('/v2/projects/files/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FilesDto',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Prepares a ZIP archive that contains the specified files.',
      description: 'Prepares a ZIP archive that contains the specified files.',
      operationId: 'archive',
    },
  })
  .get('/v2/projects/files/:fileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFileById_2Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns details of a file.',
      description: 'Returns details of a file.',
      operationId: 'getFileById_2',
    },
  })
  .get('/v2/projects/files/:fileId/download/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFileContentByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Downloads a file content.',
      description: 'Downloads a file content.',
      operationId: 'getFileContentById',
    },
  })
  .get('/v2/projects/for-external-id/:externalProjectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getByExternalId_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns project details.',
      description: 'Returns project details.',
      operationId: 'getByExternalId_1',
    },
  })
  .get('/v2/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getById_9Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns project details.',
      description:
        'Returns project details. If the specified project ID refers to Classic Project, 400 Bad Request is returned instead.',
      operationId: 'getById_9',
    },
  })
  .post('/v2/projects/:projectId/addJob', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.addJobToProcessParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns process id.',
      operationId: 'addJobToProcess',
    },
  })
  .get('/v2/projects/:projectId/catToolProject', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCATToolProjectInfoParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns if cat tool project is created or queued.',
      operationId: 'getCATToolProjectInfo',
    },
  })
  .get('/v2/projects/:projectId/clientContacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getContacts_2Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns Client Contacts information for a project.',
      description: 'Returns Client Contacts information for a project',
      operationId: 'getContacts_2',
    },
  })
  .put('/v2/projects/:projectId/clientContacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateContacts_2Params,
    body: 'SmartContactsDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Contacts for a project.',
      description: 'Updates Client Contacts for a project.',
      operationId: 'updateContacts_2',
    },
  })
  .put('/v2/projects/:projectId/clientDeadline', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateClientDeadlineParams,
    body: 'TimeDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Deadline for a project.',
      description: 'Updates Client Deadline for a project.',
      operationId: 'updateClientDeadline',
    },
  })
  .put('/v2/projects/:projectId/clientNotes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateClientNotesParams,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Notes for a project.',
      description: 'Updates Client Notes for a project.',
      operationId: 'updateClientNotes',
    },
  })
  .put('/v2/projects/:projectId/clientReferenceNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateClientReferenceNumberParams,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Client Reference Number for a project.',
      description: 'Updates Client Reference Number for a project.',
      operationId: 'updateClientReferenceNumber',
    },
  })
  .get('/v2/projects/:projectId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCustomFields_8Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns a list of custom field keys and values for a project.',
      description: 'Returns a list of custom field keys and values for a project.',
      operationId: 'getCustomFields_8',
    },
  })
  .put('/v2/projects/:projectId/customFields/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateCustomField_2Params,
    body: 'SmartCustomFieldDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates a custom field with a specified key in a project',
      description: 'Updates a custom field with a specified key in a project',
      operationId: 'updateCustomField_2',
    },
  })
  .get('/v2/projects/:projectId/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns list of files in a project.',
      description:
        'Returns list of files in a project. Only files added to the project (i.e. files that have assigned category and languages) are listed.',
      operationId: 'getFiles',
    },
  })
  .put('/v2/projects/:projectId/files/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addFiles_1Params,
    body: 'FileCategorizationsDto',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds files to the project as added by PM.',
      description:
        'Adds files to the project as added by PM. The files have to be uploaded beforehand (see "POST /v2/projects/{projectId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFiles_1',
    },
  })
  .post('/v2/projects/:projectId/files/addExternalLink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addExternalFileLinksParams,
    body: 'ExternalFileDto',
    response: { default: t.Void() },
    detail: { tags: ['Projects (Smart)(v2)'], operationId: 'addExternalFileLinks' },
  })
  .post('/v2/projects/:projectId/files/addLink', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addFileLinks_1Params,
    body: 'FileLinkCategorizationsDto',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds file links to the project as added by PM.',
      description:
        'Adds file links to the project as added by PM. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFileLinks_1',
    },
  })
  .get('/v2/projects/:projectId/files/deliverable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getDeliverableFilesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns list of files in a project, that are ready to be delivered to client.',
      description:
        'Returns list of files in a project, that are ready to be delivered to client. A file is considered deliverable to client when all of the following criteria are met:<ul><li>the file was added to a job in the last step in the process</li><li>the file is marked as verified (if it was added in a verification step and the file is verifiable, according to its category)</li><li>the job is finished (has Ready status)</li></ul>',
      operationId: 'getDeliverableFiles',
    },
  })
  .post('/v2/projects/:projectId/files/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.uploadFile_2Params,
    body: V2Model.uploadFile_2Body,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Uploads file to the project as a file uploaded by PM.',
      description:
        'Uploads file to the project as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/projects/{projectId}/files/add" operation',
      operationId: 'uploadFile_2',
    },
  })
  .get('/v2/projects/:projectId/finance', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFinance_2Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns finance information for a project.',
      description: 'Returns finance information for a project.',
      operationId: 'getFinance_2',
    },
  })
  .post('/v2/projects/:projectId/finance/payables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createPayable_2Params,
    body: 'PayableCreateDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds a payable to a project.',
      description: 'Adds a payable to a project.',
      operationId: 'createPayable_2',
    },
  })
  .put('/v2/projects/:projectId/finance/payables/:payableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updatePayable_2Params,
    body: 'PayableDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
      operationId: 'updatePayable_2',
    },
  })
  .delete('/v2/projects/:projectId/finance/payables/:payableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deletePayable_2Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      operationId: 'deletePayable_2',
    },
  })
  .post('/v2/projects/:projectId/finance/receivables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createReceivable_2Params,
    body: 'ReceivableCreateDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Adds a receivable to a project.',
      description: 'Adds a receivable to a project.',
      operationId: 'createReceivable_2',
    },
  })
  .put('/v2/projects/:projectId/finance/receivables/:receivableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateReceivable_2Params,
    body: 'ReceivableDTO',
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
      operationId: 'updateReceivable_2',
    },
  })
  .delete('/v2/projects/:projectId/finance/receivables/:receivableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteReceivable_2Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable_2',
    },
  })
  .put('/v2/projects/:projectId/internalNotes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateInternalNotesParams,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Internal Notes for a project.',
      description: 'Updates Internal Notes for a project.',
      operationId: 'updateInternalNotes',
    },
  })
  .get('/v2/projects/:projectId/jobs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getJobsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns list of jobs in a project.',
      description: 'Returns list of jobs in a project.',
      operationId: 'getJobs',
    },
  })
  .put('/v2/projects/:projectId/orderDate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateOrderedOnParams,
    body: 'TimeDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates Order Date for a project.',
      description: 'Updates Order Date for a project.',
      operationId: 'updateOrderedOn',
    },
  })
  .get('/v2/projects/:projectId/process', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getProcessIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Returns process id.',
      operationId: 'getProcessId',
    },
  })
  .put('/v2/projects/:projectId/sourceLanguage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateSourceLanguageParams,
    body: 'SourceLanguageDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates source language for a project.',
      description: 'Updates source language for a project.',
      operationId: 'updateSourceLanguage',
    },
  })
  .put('/v2/projects/:projectId/specialization', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateSpecializationParams,
    body: 'SpecializationDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates specialization for a project.',
      description: 'Updates specialization for a project.',
      operationId: 'updateSpecialization',
    },
  })
  .put('/v2/projects/:projectId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.changeStatus_2Params,
    body: 'ProjectStatusDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Changes project status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes project status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>CANCELLED – available when the job has one of the following statuses: OPEN, STARTED</li></ul>',
      operationId: 'changeStatus_2',
    },
  })
  .put('/v2/projects/:projectId/targetLanguages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateTargetLanguagesParams,
    body: 'TargetLanguagesDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates target languages for a project.',
      description: 'Updates target languages for a project.',
      operationId: 'updateTargetLanguages',
    },
  })
  .put('/v2/projects/:projectId/vendorInstructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateVendorInstructionsParams,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates instructions for all vendors performing the jobs in a project.',
      description:
        'Updates instructions for all vendors performing the jobs in a project. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
      operationId: 'updateVendorInstructions',
    },
  })
  .put('/v2/projects/:projectId/volume', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateVolumeParams,
    body: 'BigDecimalDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Projects (Smart)(v2)'],
      summary: 'Updates volume for a project.',
      description: 'Updates volume for a project.',
      operationId: 'updateVolume',
    },
  })
  .post('/v2/quotes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuoteCreateDTO',
    response: { 201: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Creates a new Smart Quote.',
      description:
        'Creates a new Smart Quote. If the specified service ID refers to Classic Quote, 400 Bad Request is returned instead.',
      operationId: 'create_7',
    },
  })
  .post('/v2/quotes/files/archive', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Prepares a ZIP archive that contains the specified files.',
      description: 'Prepares a ZIP archive that contains the specified files.',
      operationId: 'archive_1',
    },
  })
  .get('/v2/quotes/files/:fileId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFileById_3Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns details of a file.',
      description: 'Returns details of a file.',
      operationId: 'getFileById_3',
    },
  })
  .get('/v2/quotes/files/:fileId/download/:fileName', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFileContentById_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Downloads a file content.',
      description: 'Downloads a file content.',
      operationId: 'getFileContentById_1',
    },
  })
  .get('/v2/quotes/:quoteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getById_10Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns quote details.',
      description:
        'Returns quote details. If the specified quote ID refers to Classic Quote, 400 Bad Request is returned instead.',
      operationId: 'getById_10',
    },
  })
  .put('/v2/quotes/:quoteId/businessDays', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateBusinessDaysParams,
    body: V2Model.updateBusinessDaysBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Business Days for a quote.',
      description: 'Updates Business Days for a quote.',
      operationId: 'updateBusinessDays',
    },
  })
  .get('/v2/quotes/:quoteId/clientContacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getContacts_3Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns Client Contacts information for a quote.',
      description: 'Returns Client Contacts information for a quote.',
      operationId: 'getContacts_3',
    },
  })
  .put('/v2/quotes/:quoteId/clientContacts', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateContacts_3Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Client Contacts for a quote.',
      description: 'Updates Client Contacts for a quote.',
      operationId: 'updateContacts_3',
    },
  })
  .put('/v2/quotes/:quoteId/clientNotes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateClientNotes_1Params,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Client Notes for a quote.',
      description: 'Updates Client Notes for a quote.',
      operationId: 'updateClientNotes_1',
    },
  })
  .put('/v2/quotes/:quoteId/clientReferenceNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateClientReferenceNumber_1Params,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Client Reference Number for a quote.',
      description: 'Updates Client Reference Number for a quote.',
      operationId: 'updateClientReferenceNumber_1',
    },
  })
  .get('/v2/quotes/:quoteId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getCustomFields_9Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns a list of custom field keys and values for a project.',
      description: 'Returns a list of custom field keys and values for a project.',
      operationId: 'getCustomFields_9',
    },
  })
  .put('/v2/quotes/:quoteId/customFields/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateCustomField_3Params,
    body: 'SmartCustomFieldDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates a custom field with a specified key in a quote.',
      description: 'Updates a custom field with a specified key in a quote.',
      operationId: 'updateCustomField_3',
    },
  })
  .put('/v2/quotes/:quoteId/expectedDeliveryDate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateExpectedDeliveryDateParams,
    body: 'TimeDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Expected Delivery Date for a quote.',
      description: 'Updates Expected Delivery Date for a quote.',
      operationId: 'updateExpectedDeliveryDate',
    },
  })
  .get('/v2/quotes/:quoteId/files', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFiles_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns list of files in a quote.',
      description:
        'Returns list of files in a quote. Only files added to the quote (i.e. files that have assigned category and languages) are listed.',
      operationId: 'getFiles_1',
    },
  })
  .put('/v2/quotes/:quoteId/files/add', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.addFiles_2Params,
    body: 'TimeDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Adds files to the quote as added by PM.',
      description:
        'Adds files to the quote as added by PM. The files have to be uploaded beforehand (see "POST v2/quotes/{quoteId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFiles_2',
    },
  })
  .post('/v2/quotes/:quoteId/files/upload', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.uploadFile_3Params,
    body: V2Model.uploadFile_3Body,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Uploads file to the quote as a file uploaded by PM.',
      description:
        'Uploads file to the quote as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/quotes/{quoteId}/files/add" operation).',
      operationId: 'uploadFile_3',
    },
  })
  .get('/v2/quotes/:quoteId/finance', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getFinance_3Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns finance information for a quote.',
      description: 'Returns finance information for a quote.',
      operationId: 'getFinance_3',
    },
  })
  .post('/v2/quotes/:quoteId/finance/payables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createPayable_3Params,
    body: 'PayableCreateDTO',
    response: { default: 'PayableDTO' },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Adds a payable to a quote.',
      description: 'Adds a payable to a quote.',
      operationId: 'createPayable_3',
    },
  })
  .put('/v2/quotes/:quoteId/finance/payables/:payableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updatePayable_3Params,
    body: 'PayableDTO',
    response: { default: 'PayableDTO' },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates a payable.',
      description: 'Updates a payable.',
      operationId: 'updatePayable_3',
    },
  })
  .delete('/v2/quotes/:quoteId/finance/payables/:payableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deletePayable_3Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Deletes a payable.',
      description: 'Deletes a payable.',
      operationId: 'deletePayable_3',
    },
  })
  .post('/v2/quotes/:quoteId/finance/receivables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.createReceivable_3Params,
    body: 'ReceivableCreateDTO',
    response: { default: 'ReceivableDTO' },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Adds a receivable to a quote.',
      description: 'Adds a receivable to a quote.',
      operationId: 'createReceivable_3',
    },
  })
  .put('/v2/quotes/:quoteId/finance/receivables/:receivableId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateReceivable_3Params,
    body: 'ReceivableDTO',
    response: { default: 'ReceivableDTO' },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates a receivable.',
      description: 'Updates a receivable.',
      operationId: 'updateReceivable_3',
    },
  })
  .delete('/v2/quotes/:quoteId/finance/receivables/:receivableId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteReceivable_3Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Deletes a receivable.',
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable_3',
    },
  })
  .put('/v2/quotes/:quoteId/internalNotes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateInternalNotes_1Params,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Internal Notes for a quote.',
      description: 'Updates Internal Notes for a quote.',
      operationId: 'updateInternalNotes_1',
    },
  })
  .get('/v2/quotes/:quoteId/jobs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.getJobs_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Returns list of jobs in a quote.',
      description: 'Returns list of jobs in a quote.',
      operationId: 'getJobs_1',
    },
  })
  .put('/v2/quotes/:quoteId/quoteExpiry', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateQuoteExpiryParams,
    body: 'TimeDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates Quote Expiry Date for a quote.',
      description: 'Updates Quote Expiry Date for a quote.',
      operationId: 'updateQuoteExpiry',
    },
  })
  .put('/v2/quotes/:quoteId/sourceLanguage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateSourceLanguage_1Params,
    body: 'SourceLanguageDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates source language for a quote.',
      description: 'Updates source language for a quote.',
      operationId: 'updateSourceLanguage_1',
    },
  })
  .put('/v2/quotes/:quoteId/specialization', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateSpecialization_1Params,
    body: 'SpecializationDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates specialization for a quote.',
      description: 'Updates specialization for a quote.',
      operationId: 'updateSpecialization_1',
    },
  })
  .put('/v2/quotes/:quoteId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.changeStatus_3Params,
    body: 'ProjectStatusDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Changes quote status if possible (400 Bad Request is returned otherwise).',
      description:
        'Changes quote status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>PENDING – available when the job has one of the following statuses: REQUESTED, REJECTED</li><li>SENT – available when the job has one of the following statuses: PENDING</li><li>APPROVED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT, APPROVED_BY_CLIENT</li><li>REJECTED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT</li></ul>',
      operationId: 'changeStatus_3',
    },
  })
  .put('/v2/quotes/:quoteId/targetLanguages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateTargetLanguages_1Params,
    body: 'TargetLanguagesDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates target languages for a quote.',
      description: 'Updates target languages for a quote.',
      operationId: 'updateTargetLanguages_1',
    },
  })
  .put('/v2/quotes/:quoteId/vendorInstructions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateVendorInstructions_1Params,
    body: 'StringDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates instructions for all vendors performing the jobs in a quote.',
      description:
        'Updates instructions for all vendors performing the jobs in a quote. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
      operationId: 'updateVendorInstructions_1',
    },
  })
  .put('/v2/quotes/:quoteId/volume', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.updateVolume_1Params,
    body: 'BigDecimalDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Quotes (Smart)(v2)'],
      summary: 'Updates volume for a quote.',
      description: 'Updates volume for a quote.',
      operationId: 'updateVolume_1',
    },
  })
