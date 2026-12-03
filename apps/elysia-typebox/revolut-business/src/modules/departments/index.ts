import { Elysia, t } from 'elysia'
import { DepartmentSchema, ErrorWithIdSchema } from '../../components/schemas'
import { DepartmentsModel } from './model'

export const departments = new Elysia()
  .model({ Department: DepartmentSchema, ErrorWithId: ErrorWithIdSchema })
  .get('/departments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DepartmentsModel.getDepartmentsQuery,
    headers: DepartmentsModel.getDepartmentsHeaders,
    response: {
      200: DepartmentsModel.getDepartmentsResponse200,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve a list of departments',
      description:
        'Get a paginated list of all departments in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getDepartments',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/departments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DepartmentsModel.createDepartmentHeaders,
    body: DepartmentsModel.createDepartmentBody,
    response: {
      201: DepartmentsModel.createDepartmentResponse201,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      409: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create a department',
      description:
        'Create a new department in your business.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createDepartment',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/departments/:department_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DepartmentsModel.getDepartmentParams,
    headers: DepartmentsModel.getDepartmentHeaders,
    response: {
      200: 'Department',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Retrieve a department',
      description:
        'Get details of a specific department by its ID.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Read | `departments:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getDepartment',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/departments/:department_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DepartmentsModel.deleteDepartmentParams,
    headers: DepartmentsModel.deleteDepartmentHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Delete a department',
      description:
        'Delete a specific department from your business.\n\n:::note\nDeleting a department does not delete the team members assigned to it.\nThe department assignment is simply removed from the team members.\n:::\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'deleteDepartment',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .patch('/departments/:department_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DepartmentsModel.updateDepartmentParams,
    headers: DepartmentsModel.updateDepartmentHeaders,
    body: DepartmentsModel.updateDepartmentBody,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      409: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update a department',
      description:
        'Update the name of a specific department.\n\nFor more information, see the guides: [Manage departments](https://developer.revolut.com/docs/guides/manage-accounts/teams/manage-departments).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Team** | Departments | Write | `departments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'updateDepartment',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
