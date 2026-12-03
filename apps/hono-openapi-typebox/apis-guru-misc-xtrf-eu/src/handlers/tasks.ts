import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          removeFilesFromDisc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          removeExternalProjects: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          forceJobsRemoval: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
              schema: resolver(toStandardSchemaV1(StringDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates Client Task PO Number of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(ContactsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns contacts of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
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
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(ContactsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates contacts of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator('json', toStandardSchemaV1(ContactsDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator('json', toStandardSchemaV1(CustomFieldsDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(ProjectDatesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns dates of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ProjectDatesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates dates of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator('json', toStandardSchemaV1(ProjectDatesDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(TaskFilesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns lists of files of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator('json', toStandardSchemaV1(FileDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(InstructionsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns instructions of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(InstructionsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates instructions of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator('json', toStandardSchemaV1(InstructionsDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(StringDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates name of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(TaskProgressDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns progress of a given task.',
      tags: ['Tasks (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ taskId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
