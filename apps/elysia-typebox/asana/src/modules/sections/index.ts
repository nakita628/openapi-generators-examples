import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  TaskCompactSchema,
} from '../../components/schemas'
import { SectionsModel } from './model'

export const sections = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    ProjectCompact: ProjectCompactSchema,
    SectionCompact: SectionCompactSchema,
    SectionRequest: SectionRequestSchema,
    SectionResponse: SectionResponseSchema,
    SectionTaskInsertRequest: SectionTaskInsertRequestSchema,
    TaskCompact: TaskCompactSchema,
  })
  .get('/sections/:section_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getSectionParams,
    query: SectionsModel.getSectionQuery,
    response: {
      200: SectionsModel.getSectionResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sections'],
      summary: 'Get a section',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the complete record for a single section.',
      operationId: 'getSection',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .put('/sections/:section_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.updateSectionParams,
    query: SectionsModel.updateSectionQuery,
    body: SectionsModel.updateSectionBody,
    response: {
      200: SectionsModel.updateSectionResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sections'],
      summary: 'Update a section',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged. (note that\nat this time, the only field that can be updated is the `name` field.)\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated section record.',
      operationId: 'updateSection',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .delete('/sections/:section_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.deleteSectionParams,
    query: SectionsModel.deleteSectionQuery,
    response: {
      200: SectionsModel.deleteSectionResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sections'],
      summary: 'Delete a section',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing section can be deleted by making a DELETE request on\nthe URL for that section.\n\nNote that sections must be empty to be deleted.\n\nThe last remaining section cannot be deleted.\n\nReturns an empty data block.',
      operationId: 'deleteSection',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .post('/sections/:section_gid/addTask', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.addTaskForSectionParams,
    query: SectionsModel.addTaskForSectionQuery,
    body: SectionsModel.addTaskForSectionBody,
    response: {
      200: SectionsModel.addTaskForSectionResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sections'],
      summary: 'Add task to section',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdd a task to a specific, existing section. This will remove the task from other sections of the project.\n\nThe task will be inserted at the top of a section unless an insert_before or insert_after parameter is declared.\n\nThis does not work for separators (tasks with the resource_subtype of section).',
      operationId: 'addTaskForSection',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .get('/sections/:section_gid/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SectionsModel.getTasksForSectionParams,
    query: SectionsModel.getTasksForSectionQuery,
    response: {
      200: SectionsModel.getTasksForSectionResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get tasks from a section',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n*Board view only*: Returns the compact section records for all tasks within the given section.',
      operationId: 'getTasksForSection',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
