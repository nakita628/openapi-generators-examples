import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CommonLanguageCombinationDTOSchema,
  ContactsDTOSchema,
  CustomFieldsDTOSchema,
  FinanceDTOSchema,
  InstructionsDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ProjectDTOv1Schema,
  ProjectDatesDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  TaskCreateDTOSchema,
  TaskDTOSchema,
} from '../components'

export const projectsHandler = new Hono()
  .post(
    '/projects',
    describeRoute({
      description:
        'Creates a new Classic Project. If the specified service ID refers to Smart Project, 400 Bad Request is returned instead.',
      operationId: 'create_5',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/createProject.json#responseBody',
                },
              },
              schema: resolver(ProjectDTOv1Schema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new Classic Project.',
      tags: ['Projects (Classic)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/files/:fileId/download',
    describeRoute({
      description: 'Downloads a file.',
      operationId: 'getFileById',
      responses: { default: { content: { 'multipart/form-data': {} }, description: 'Success!' } },
      summary: 'Downloads a file.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ fileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/ids',
    describeRoute({
      description: "Returns projects' internal identifiers.",
      operationId: 'getAllIds_6',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/getIds.json#responseBody',
                },
              },
              schema: resolver(
                v.array(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns projects' internal identifiers.",
      tags: ['Projects (Classic)'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId',
    describeRoute({
      description:
        'Returns project details. If the specified project ID refers to Smart Project, 400 Bad Request is returned instead.',
      operationId: 'getById_7',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/getById.json#responseBody',
                },
              },
              schema: resolver(ProjectDTOv1Schema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns project details.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('query', v.partial(v.object({ embed: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId',
    describeRoute({
      description: 'Removes a project.',
      operationId: 'delete_12',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/contacts',
    describeRoute({
      description: 'Returns contacts of a given project.',
      operationId: 'getContacts',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/getContacts.json#responseBody',
                },
              },
              schema: resolver(ContactsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns contacts of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/contacts',
    describeRoute({
      description: 'Updates contacts of a given project.',
      operationId: 'updateContacts',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/updateContacts.json#responseBody',
                },
              },
              schema: resolver(ContactsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates contacts of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', ContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given project.',
      operationId: 'getCustomFields_5',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/customFields',
    describeRoute({
      description: 'Updates custom fields of a given project.',
      operationId: 'updateCustomFields_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v1/projects/updateCustomFields.json#responseBody',
                },
              },
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/dates',
    describeRoute({
      description: 'Returns dates of a given project.',
      operationId: 'getDates_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/getDates.json#responseBody',
                },
              },
              schema: resolver(ProjectDatesDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns dates of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/dates',
    describeRoute({
      description: 'Updates dates of a given project.',
      operationId: 'updateDates_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/updateDates.json#responseBody',
                },
              },
              schema: resolver(ProjectDatesDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates dates of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', ProjectDatesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/projects/:projectId/finance',
    describeRoute({
      description: 'Returns finance of a given project.',
      operationId: 'getFinance',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/getFinance.json#responseBody',
                },
              },
              schema: resolver(FinanceDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns finance of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/finance/payables',
    describeRoute({
      description: 'Adds a payable to a project.',
      operationId: 'createPayable',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/createPayable.json#responseBody',
                },
              },
              schema: resolver(PayableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a payable to a project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/payables/:payableId',
    describeRoute({
      description: 'Updates a payable.',
      operationId: 'updatePayable',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/updatePayable.json#responseBody',
                },
              },
              schema: resolver(PayableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a payable.',
      tags: ['Projects (Classic)'],
    }),
    validator(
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
    validator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/payables/:payableId',
    describeRoute({
      description: 'Deletes a payable.',
      operationId: 'deletePayable',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a payable.',
      tags: ['Projects (Classic)'],
    }),
    validator(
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
    '/projects/:projectId/finance/receivables',
    describeRoute({
      description: 'Adds a receivable to a project.',
      operationId: 'createReceivable',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/createReceivable.json#responseBody',
                },
              },
              schema: resolver(ReceivableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a receivable to a project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Updates a receivable.',
      operationId: 'updateReceivable',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/updateReceivable.json#responseBody',
                },
              },
              schema: resolver(ReceivableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a receivable.',
      tags: ['Projects (Classic)'],
    }),
    validator(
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
    validator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/projects/:projectId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a receivable.',
      tags: ['Projects (Classic)'],
    }),
    validator(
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
  .get(
    '/projects/:projectId/instructions',
    describeRoute({
      description: 'Returns instructions of a given project.',
      operationId: 'getInstructions',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/getInstructions.json#responseBody',
                },
              },
              schema: resolver(InstructionsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns instructions of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/projects/:projectId/instructions',
    describeRoute({
      description: 'Updates instructions of a given project.',
      operationId: 'updateInstructions_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v1/projects/updateInstructions.json#responseBody',
                },
              },
              schema: resolver(InstructionsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates instructions of a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/languageCombinations',
    describeRoute({
      description:
        'Creates a new language combination for a given project without creating a task.',
      operationId: 'createLanguageCombination',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v1/projects/createLanguageCombination.json#responseBody',
                },
              },
              schema: resolver(CommonLanguageCombinationDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new language combination for a given project without creating a task.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', CommonLanguageCombinationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/projects/:projectId/tasks',
    describeRoute({
      description:
        'Creates a new task for a given project.<p>\n  Required fields:\n  <ul>\n    <li>languageCombination</li>\n    <li>specializationId</li>\n    <li>workflowId</li>\n  </ul>\n</p>\n',
      operationId: 'createTask',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/projects/createTask.json#responseBody',
                },
              },
              schema: resolver(TaskDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new task for a given project.',
      tags: ['Projects (Classic)'],
    }),
    validator('param', v.object({ projectId: v.string() })),
    validator('json', TaskCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
