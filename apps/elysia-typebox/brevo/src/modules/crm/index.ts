import { Elysia, t } from 'elysia'
import {
  DealSchema,
  FileDataSchema,
  NoteSchema,
  NoteDataSchema,
  PipelineSchema,
  PipelinesSchema,
  TaskSchema,
  TaskReminderSchema,
  ErrorModelSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    Deal: DealSchema,
    FileData: FileDataSchema,
    Note: NoteSchema,
    NoteData: NoteDataSchema,
    Pipeline: PipelineSchema,
    Pipelines: PipelinesSchema,
    Task: TaskSchema,
    TaskReminder: TaskReminderSchema,
    ErrorModel: ErrorModelSchema,
  })
  .post('/crm/attributes', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrmModel.postCrmAttributesBody,
    response: { 200: CrmModel.postCrmAttributesResponse200, 400: 'ErrorModel' },
    detail: {
      tags: ['Companies', 'Deals'],
      summary: 'Create a company/deal attribute',
      description:
        'Create a new custom attribute for companies or deals. The attribute label must be unique within the object type, cannot exceed 50 characters, and cannot use reserved names. For `single-select` or `multi-choice` attribute types, you must also provide the `optionsLabels` array.',
      operationId: 'postCrmAttributes',
    },
  })
  .delete('/crm/attributes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmAttributesByIdParams,
    response: {
      204: t.Void(),
      400: CrmModel.deleteCrmAttributesByIdResponse400,
      404: CrmModel.deleteCrmAttributesByIdResponse404,
    },
    detail: {
      tags: ['companies', 'deals'],
      summary: 'Delete an attribute',
      description:
        'Delete an existing custom attribute by its identifier. This permanently removes the attribute definition and cleans up all references to it across companies or deals. System-default and non-editable attributes cannot be deleted.',
      operationId: 'deleteCrmAttributesById',
    },
  })
  .patch('/crm/attributes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmAttributesByIdParams,
    body: CrmModel.patchCrmAttributesByIdBody,
    response: {
      204: t.Void(),
      400: CrmModel.patchCrmAttributesByIdResponse400,
      404: CrmModel.patchCrmAttributesByIdResponse404,
    },
    detail: {
      tags: ['companies', 'deals'],
      summary: 'Update an attribute',
      description:
        "Update an existing custom attribute''s label or options. You can rename the attribute label or modify the available options for `single-select` and `multi-choice` attribute types. System-default attributes cannot be modified except for specific editable fields.",
      operationId: 'patchCrmAttributesById',
    },
  })
  .get('/crm/attributes/companies', () => { throw new Error('Not implemented') }, {
    response: {
      200: CrmModel.getCrmAttributesCompaniesResponse200,
      400: CrmModel.getCrmAttributesCompaniesResponse400,
    },
    detail: {
      tags: ['Companies'],
      summary: 'Get company attributes',
      description:
        'Retrieve the list of all attributes defined for companies, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
      operationId: 'getCrmAttributesCompanies',
    },
  })
  .get('/crm/attributes/deals', () => { throw new Error('Not implemented') }, {
    response: {
      200: CrmModel.getCrmAttributesDealsResponse200,
      400: CrmModel.getCrmAttributesDealsResponse400,
    },
    detail: {
      tags: ['Deals'],
      summary: 'Get deal attributes',
      description:
        'Retrieve the list of all attributes defined for deals, including both system-default and custom attributes. Each attribute includes its label, internal name, type, required status, and available options for select-type attributes.',
      operationId: 'getCrmAttributesDeals',
    },
  })
  .get('/crm/deals', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmDealsQuery,
    response: { 200: CrmModel.getCrmDealsResponse200, 400: CrmModel.getCrmDealsResponse400 },
    detail: {
      tags: ['Deals'],
      summary: 'Get all deals',
      description:
        'Retrieve a paginated list of deals with optional filtering, sorting, and search capabilities. Results can be filtered by attributes such as deal name or owner, linked companies, linked contacts, or modification/creation timestamps. Default sort order is descending by creation date.',
      operationId: 'getCrmDeals',
    },
  })
  .post('/crm/deals', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrmModel.postCrmDealsBody,
    response: { 201: CrmModel.postCrmDealsResponse201, 400: t.Void() },
    detail: {
      tags: ['Deals'],
      summary: 'Create a deal',
      description:
        'Create a new deal in the CRM with the specified name, attributes, and optional associations to contacts and companies. You can assign the deal to a specific pipeline and stage by providing `pipeline` and `deal_stage` attribute IDs, which can be retrieved from the pipeline details endpoint.',
      operationId: 'postCrmDeals',
    },
  })
  .post('/crm/deals/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrmModel.postCrmDealsImportBody,
    response: {
      200: CrmModel.postCrmDealsImportResponse200,
      400: CrmModel.postCrmDealsImportResponse400,
    },
    detail: {
      tags: ['Deals'],
      summary: 'Import deals(creation and updation)',
      description: 'Import deals from a CSV file with mapping options.',
      operationId: 'postCrmDealsImport',
    },
  })
  .patch('/crm/deals/link-unlink/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmDealsLinkUnlinkByIdParams,
    body: CrmModel.patchCrmDealsLinkUnlinkByIdBody,
    response: { 204: t.Void(), 400: 'ErrorModel' },
    detail: {
      tags: ['Deals'],
      summary: 'Link and Unlink a deal with contacts and companies',
      description:
        'Link or unlink contacts and companies with a specific deal in a single request. You can simultaneously link new contacts/companies and unlink existing ones by providing the respective ID arrays in the request body.',
      operationId: 'patchCrmDealsLinkUnlinkById',
    },
  })
  .get('/crm/deals/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmDealsByIdParams,
    response: { 200: 'Deal', 400: 'ErrorModel', 404: 'ErrorModel' },
    detail: {
      tags: ['Deals'],
      summary: 'Get a deal',
      description:
        'Retrieve the full details of a single deal by its identifier, including its attributes, pipeline stage, linked contacts, and linked companies. Returns a 404 error if the deal does not exist.',
      operationId: 'getCrmDealsById',
    },
  })
  .delete('/crm/deals/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmDealsByIdParams,
    response: { 204: t.Void(), 400: CrmModel.deleteCrmDealsByIdResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Deals'],
      summary: 'Delete a deal',
      description:
        'Permanently delete a deal by its identifier. The requesting user must be the deal owner or have manage permission on deals; otherwise, a 403 Forbidden error is returned.',
      operationId: 'deleteCrmDealsById',
    },
  })
  .patch('/crm/deals/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmDealsByIdParams,
    body: CrmModel.patchCrmDealsByIdBody,
    response: { 204: t.Void(), 400: CrmModel.patchCrmDealsByIdResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Deals'],
      summary: 'Update a deal',
      description:
        "Update an existing deal''s attributes, name, linked contacts, or linked companies. Note that passing `linkedContactsIds` or `linkedCompaniesIds` replaces the entire list of associations, so omitted IDs will be removed. To move a deal to a different pipeline or stage, provide both the `pipeline` and `deal_stage` attribute IDs.",
      operationId: 'patchCrmDealsById',
    },
  })
  .get('/crm/files', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmFilesQuery,
    response: { 200: CrmModel.getCrmFilesResponse200, 400: CrmModel.getCrmFilesResponse400 },
    detail: {
      tags: ['Files'],
      summary: 'Get all files',
      description:
        'Retrieve a paginated list of CRM files with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 files per page.',
      operationId: 'getCrmFiles',
    },
  })
  .post('/crm/files', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrmModel.postCrmFilesBody,
    response: { 201: 'FileData', 400: CrmModel.postCrmFilesResponse400 },
    detail: {
      tags: ['Files'],
      summary: 'Upload a file',
      description:
        'Upload a file and associate it with a contact, company, or deal. The file must be sent as multipart form data with a maximum size of 10 MB. You can optionally link the file to a specific entity by providing the corresponding entity ID.',
      operationId: 'postCrmFiles',
    },
  })
  .get('/crm/files/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmFilesByIdParams,
    response: {
      200: CrmModel.getCrmFilesByIdResponse200,
      400: CrmModel.getCrmFilesByIdResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Files'],
      summary: 'Download a file',
      description:
        'Get a temporary download URL for a CRM file by its identifier. The returned URL is valid for 5 minutes only and provides direct access to the file content.',
      operationId: 'getCrmFilesById',
    },
  })
  .delete('/crm/files/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmFilesByIdParams,
    response: { 204: t.Void(), 400: CrmModel.deleteCrmFilesByIdResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Files'],
      summary: 'Delete a file',
      description:
        'Permanently delete a CRM file by its identifier. This removes the file from storage and unlinks it from any associated contacts, companies, or deals.',
      operationId: 'deleteCrmFilesById',
    },
  })
  .get('/crm/files/:id/data', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmFilesByIdDataParams,
    response: { 200: 'FileData', 400: CrmModel.getCrmFilesByIdDataResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Files'],
      summary: 'Get file details',
      description:
        'Retrieve the metadata and details of a specific CRM file by its identifier. This returns information such as the file name, size, type, creation date, and associated entities, but does not include the file content itself.',
      operationId: 'getCrmFilesByIdData',
    },
  })
  .get('/crm/notes', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmNotesQuery,
    response: { 200: CrmModel.getCrmNotesResponse200, 400: CrmModel.getCrmNotesResponse400 },
    detail: {
      tags: ['Notes'],
      summary: 'Get all notes',
      description:
        'Retrieve a paginated list of CRM notes with optional filtering by entity type, entity IDs, and date range. Results are sorted by creation date in descending order by default, with a default limit of 50 notes per page.',
      operationId: 'getCrmNotes',
    },
  })
  .post('/crm/notes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NoteData',
    response: {
      200: CrmModel.postCrmNotesResponse200,
      400: CrmModel.postCrmNotesResponse400,
      415: 'ErrorModel',
    },
    detail: {
      tags: ['Notes'],
      summary: 'Create a note',
      description:
        'Create a new CRM note and optionally associate it with contacts, companies, or deals. The note text content is required, and you can link the note to multiple entities simultaneously during creation.',
      operationId: 'postCrmNotes',
    },
  })
  .get('/crm/notes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmNotesByIdParams,
    response: { 200: 'Note', 400: CrmModel.getCrmNotesByIdResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Notes'],
      summary: 'Get a note',
      description:
        "Retrieve the full details of a single CRM note by its identifier. The response includes the note''s text content, creation date, author, and any associated contacts, companies, or deals.",
      operationId: 'getCrmNotesById',
    },
  })
  .delete('/crm/notes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmNotesByIdParams,
    response: { 204: t.Void(), 400: CrmModel.deleteCrmNotesByIdResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Notes'],
      summary: 'Delete a note',
      description:
        'Permanently delete a CRM note by its identifier. This removes the note and unlinks it from any associated contacts, companies, or deals.',
      operationId: 'deleteCrmNotesById',
    },
  })
  .patch('/crm/notes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmNotesByIdParams,
    body: 'NoteData',
    response: {
      204: t.Void(),
      400: CrmModel.patchCrmNotesByIdResponse400,
      404: 'ErrorModel',
      415: 'ErrorModel',
    },
    detail: {
      tags: ['Notes'],
      summary: 'Update a note',
      description:
        "Update an existing CRM note''s text content and its associations with contacts, companies, or deals. You can modify the note text, change the pinned status, or update the linked entities.",
      operationId: 'patchCrmNotesById',
    },
  })
  .get('/crm/pipeline/details', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Pipeline', 400: CrmModel.getCrmPipelineDetailsResponse400 },
    detail: {
      tags: ['Deals'],
      summary: 'Get pipeline stages',
      description:
        'This endpoint is deprecated. Prefer /crm/pipeline/details/{pipelineID} instead.',
      operationId: 'getCrmPipelineDetails',
    },
  })
  .get('/crm/pipeline/details/all', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Pipelines', 400: 'ErrorModel' },
    detail: {
      tags: ['Deals'],
      summary: 'Get all pipelines',
      description:
        "Retrieve the list of all deal pipelines configured for your account, including each pipeline''s stages and settings. If no pipelines have been configured yet, a default pipeline is automatically created and returned.",
      operationId: 'getCrmPipelineDetailsAll',
    },
  })
  .get('/crm/pipeline/details/:pipelineID', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmPipelineDetailsByPipelineIDParams,
    response: { 200: 'Pipelines', 400: 'ErrorModel' },
    detail: {
      tags: ['Deals'],
      summary: 'Get a pipeline',
      description:
        'Retrieve the details of a specific deal pipeline by its identifier, including its stages, stage ordering, and configuration. Use this endpoint to obtain the pipeline and stage IDs needed when creating or updating deals.',
      operationId: 'getCrmPipelineDetailsByPipelineID',
    },
  })
  .get('/crm/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmModel.getCrmTasksQuery,
    response: { 200: CrmModel.getCrmTasksResponse200, 400: CrmModel.getCrmTasksResponse400 },
    detail: {
      tags: ['Tasks'],
      summary: 'Get all tasks',
      description:
        'Retrieve a paginated list of CRM tasks with optional filtering by task type, status, date range, assignee, and linked entities (contacts, deals, companies). Results are sorted by creation date in descending order by default, with a default limit of 50 tasks per page.',
      operationId: 'getCrmTasks',
    },
  })
  .post('/crm/tasks', ({ body }) => { throw new Error('Not implemented') }, {
    body: CrmModel.postCrmTasksBody,
    response: { 201: CrmModel.postCrmTasksResponse201, 400: t.Void() },
    detail: {
      tags: ['Tasks'],
      summary: 'Create a task',
      description:
        'Create a new CRM task with the specified name, type, due date, and optional associations to contacts, companies, or deals. A task requires a name, task type ID, and due date at minimum. You can also set a duration, notes, a reminder, and assign the task to a specific user.',
      operationId: 'postCrmTasks',
    },
  })
  .get('/crm/tasks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmTasksByIdParams,
    response: { 200: 'Task', 400: 'ErrorModel', 404: 'ErrorModel' },
    detail: {
      tags: ['Tasks'],
      summary: 'Get a task',
      description:
        "Retrieve the full details of a single CRM task by its identifier. The response includes the task''s name, type, status, due date, duration, notes, assignee, reminder settings, and linked contacts, companies, or deals.",
      operationId: 'getCrmTasksById',
    },
  })
  .delete('/crm/tasks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmTasksByIdParams,
    response: { 204: t.Void(), 400: CrmModel.deleteCrmTasksByIdResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete a task',
      description:
        'Permanently delete a CRM task by its identifier. This removes the task and cancels any associated reminders. The requesting user must be the task assignee or have manage permission on tasks.',
      operationId: 'deleteCrmTasksById',
    },
  })
  .patch('/crm/tasks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.patchCrmTasksByIdParams,
    body: CrmModel.patchCrmTasksByIdBody,
    response: { 204: t.Void(), 400: CrmModel.patchCrmTasksByIdResponse400, 404: 'ErrorModel' },
    detail: {
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        "Update an existing CRM task''s properties such as name, type, due date, status, duration, notes, assignee, reminder, or linked entities. Only the fields provided in the request body will be updated; omitted fields remain unchanged.",
      operationId: 'patchCrmTasksById',
    },
  })
  .get('/crm/tasktypes', () => { throw new Error('Not implemented') }, {
    response: {
      200: CrmModel.getCrmTasktypesResponse200,
      400: CrmModel.getCrmTasktypesResponse400,
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get all task types',
      description:
        'Retrieve the list of all available task types, such as Email, Call, Meeting, Todo, Lunch, Deadline, and LinkedIn. If no task types exist yet, the default set is automatically created and returned. Use the task type ID when creating or updating tasks.',
      operationId: 'getCrmTasktypes',
    },
  })
