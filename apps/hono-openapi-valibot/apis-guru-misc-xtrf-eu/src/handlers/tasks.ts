import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContactsDTOSchema,
  CustomFieldsDTOSchema,
  FileDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  StringDTOSchema,
  TaskFilesDTOSchema,
  TaskProgressDTOSchema,
} from '../components'

export const tasksHandler = new Hono()
  .delete(
    '/tasks/:taskId',
    describeRoute({
      description: 'Removes a task.',
      operationId: 'delete_14',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          removeFilesFromDisc: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          removeExternalProjects: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          forceJobsRemoval: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/clientTaskPONumber',
    describeRoute({
      description: 'Updates Client Task PO Number of a given task.',
      operationId: 'updateClientTaskPONumber',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v1/tasks/updateClientTaskPONumber.json#responseBody',
                },
              },
              schema: resolver(StringDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates Client Task PO Number of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/contacts',
    describeRoute({
      description: 'Returns contacts of a given task.',
      operationId: 'getContacts_1',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/getContacts.json#responseBody',
                },
              },
              schema: resolver(ContactsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns contacts of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/contacts',
    describeRoute({
      description: 'Updates contacts of a given task.',
      operationId: 'updateContacts_1',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': { schema: resolver(ContactsDTOSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Updates contacts of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', ContactsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given task.',
      operationId: 'getCustomFields_7',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/customFields',
    describeRoute({
      description: 'Updates custom fields of a given task.',
      operationId: 'updateCustomFields_5',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/updateCustomFields.json#responseBody',
                },
              },
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/dates',
    describeRoute({
      description: 'Returns dates of a given task.',
      operationId: 'getDates_3',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/getDates.json#responseBody',
                },
              },
              schema: resolver(ProjectDatesDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns dates of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/dates',
    describeRoute({
      description: 'Updates dates of a given task.',
      operationId: 'updateDates_2',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              schema: resolver(ProjectDatesDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates dates of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', ProjectDatesDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/files',
    describeRoute({
      description:
        'Returns several lists of files for a given task: input files divided by type, output files, bundles, files per job, preview files.',
      operationId: 'getTaskFiles',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/getTaskFiles.json#responseBody',
                },
              },
              schema: resolver(TaskFilesDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns lists of files of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/files/input',
    describeRoute({
      description: 'Adds files to a given task.',
      operationId: 'addFile',
      responses: { '204': { description: 'Success' } },
      summary: 'Adds files to a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', FileDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/instructions',
    describeRoute({
      description: 'Returns instructions of a given task.',
      operationId: 'getInstructions_2',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/getInstructions.json#responseBody',
                },
              },
              schema: resolver(InstructionsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns instructions of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/instructions',
    describeRoute({
      description: 'Updates instructions of a given task.',
      operationId: 'updateInstructions_3',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/updateInstructions.json#responseBody',
                },
              },
              schema: resolver(InstructionsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates instructions of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/:taskId/name',
    describeRoute({
      description: 'Updates name of a given task.',
      operationId: 'updateName',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/updateName.json#responseBody',
                },
              },
              schema: resolver(StringDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates name of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    validator('json', StringDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/:taskId/progress',
    describeRoute({
      description:
        "Returns progress of a given task. Progress contains information about task's status (ie. opened or ready) and current phase (ie. translation). Workflow phase is defined as the first one which contains not ready jobs (ie. opened or started). When no such job exists then workflow phase is not included.",
      operationId: 'getProgress',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/tasks/getProgress.json#responseBody',
                },
              },
              schema: resolver(TaskProgressDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns progress of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/:taskId/start',
    describeRoute({
      description: 'Starts a task.',
      operationId: 'start_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Starts a task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
