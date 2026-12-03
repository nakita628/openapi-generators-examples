import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BigDecimalDTOSchema,
  CATToolProjectDTOSchema,
  CustomFieldsDTOSchema,
  ExternalFileDtoSchema,
  FileCategorizationsDtoSchema,
  FileDtoSchema,
  FileLinkCategorizationsDtoSchema,
  FileToUploadDtoSchema,
  FilesArchiveDtoSchema,
  FilesDtoSchema,
  FilesShareStatusDtoSchema,
  FinanceDTOSchema,
  JobDatesDtoSchema,
  JobDtoSchema,
  JobStatusDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  ProjectCreateDTOSchema,
  ProjectDTOv2Schema,
  ProjectFileDtoSchema,
  ProjectStatusDTOSchema,
  QuoteCreateDTOSchema,
  QuoteDTOv2Schema,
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

export const v2Handler = new Hono()
  .get(
    '/v2/jobs/for-external-id',
    describeRoute({
      operationId: 'getByExternalId',
      responses: {
        default: {
          content: { 'application/json;charset=UTF-8': {} },
          description: 'default response',
        },
      },
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          externalProjectId: Type.Optional(Type.String()),
          externalId: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId',
    describeRoute({
      description: 'Returns details for a job.',
      operationId: 'getFileById_1',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/jobs/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectFileDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns details for a job.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/dates',
    describeRoute({
      description: 'Updates dates of a given job.',
      operationId: 'changeDates',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates dates of a given job.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(JobDatesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/addExternalLink',
    describeRoute({
      operationId: 'addExternalFileLink',
      responses: {
        default: {
          content: { 'application/json;charset=UTF-8': {} },
          description: 'default response',
        },
      },
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(ExternalFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/delivered',
    describeRoute({
      description: 'Returns list of files delivered in the job.',
      operationId: 'getDeliveredFiles',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/jobs/getDeliveredFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectFileDtoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of files delivered in the job.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/delivered/add',
    describeRoute({
      description:
        'Adds files to the project as delivered in the job. The files have to be uploaded beforehand (see "POST /jobs/{jobId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFiles',
      responses: { '204': { description: 'Success' } },
      summary: 'Adds files to the project as delivered in the job.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(FileCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/addLink',
    describeRoute({
      description:
        'Adds file link to the project as a link delivered in the job. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFileLinks',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/jobs/addFileLinksToJob.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilesDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds file link to the project as a link delivered in the job.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(FileLinkCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/jobs/:jobId/files/delivered/upload',
    describeRoute({
      description:
        'Uploads file to the project as a file delivered in the job. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /jobs/{jobId}/files/add" operation).',
      operationId: 'uploadFile_1',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/jobs/uploadFile.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FileDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Uploads file to the project as a file delivered in the job.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('form', toStandardSchemaV1(FileToUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedReferenceFiles',
    describeRoute({
      description: 'Returns list of files shared with the job as Reference Files.',
      operationId: 'getSharedReferenceFiles',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v2/jobs/getSharedReferenceFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectFileDtoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of files shared with the job as Reference Files.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedReferenceFiles/share',
    describeRoute({
      description:
        'Shares selected files as Reference Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Work File, it will now be shared as Reference File (and not as Work File).',
      operationId: 'shareAsReferenceFiles',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v2/jobs/shareAsReferenceFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilesShareStatusDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Shares selected files as Reference Files with a job in a project.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/jobs/:jobId/files/sharedWorkFiles',
    describeRoute({
      description: 'Returns list of files shared with the job as Work Files.',
      operationId: 'getSharedWorkFiles',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/jobs/getSharedWorkFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectFileDtoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of files shared with the job as Work Files.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/sharedWorkFiles/share',
    describeRoute({
      description:
        'Shares selected files as Work Files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were already shared with the job. If a file was shared with the job as Reference File, it will now be shared as Work File (and not as Reference File).',
      operationId: 'shareAsWorkFiles',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/jobs/shareAsWorkFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilesShareStatusDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Shares selected files as Work Files with a job in a project.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/files/stopSharing',
    describeRoute({
      description:
        'Stops sharing selected files with a job in a project. The files and the job have to be part of the same project. The operation is finished successfully even if some of the selected files were not shared with the job.',
      operationId: 'stopSharing',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/jobs/stopSharing.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilesShareStatusDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Stops sharing selected files with a job in a project.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/instructions',
    describeRoute({
      description:
        'Updates instructions for a job. See also "PUT /projects/{projectId}/vendorInstructions" and "PUT /quotes/{quoteId}/vendorInstructions" for updating instructions for all jobs in a project or quote.',
      operationId: 'updateInstructions_4',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates instructions for a job.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/status',
    describeRoute({
      description:
        'Changes job status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys:<ul><li>OPEN – available when the job has one of the following statuses: ACCEPTED, CANCELED</li><li>ACCEPTED – available when the job has one of the following statuses: OPEN (Vendor and dates have to be set before calling the operation), STARTED</li><li>STARTED – available when the job has one of the following statuses: ACCEPTED, READY</li><li>READY – available when the job has one of the following statuses: STARTED</li><li>CANCELLED – available when the job has one of the following statuses: OPEN, ACCEPTED, STARTED, OFFERS_SENT</li><li>OFFERS_SENT – not available as a target status for this operation</li></ul>',
      operationId: 'changeStatus_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Changes job status if possible (400 Bad Request is returned otherwise).',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(JobStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/jobs/:jobId/vendor',
    describeRoute({
      description: 'Assigns vendor to a job in a project.',
      operationId: 'assignVendor_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Assigns vendor to a job in a project.',
      tags: ['Jobs (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
    validator('json', toStandardSchemaV1(VendorPriceProfileDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects',
    describeRoute({
      description:
        'Creates a new Smart Project. If the specified service ID refers to Classic Project, 400 Bad Request is returned instead.',
      operationId: 'create_6',
      responses: {
        '201': {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/createProject.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectDTOv2Schema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new Smart Project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('json', toStandardSchemaV1(ProjectCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/files/archive',
    describeRoute({
      description: 'Prepares a ZIP archive that contains the specified files.',
      operationId: 'archive',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/archive.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilesArchiveDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Prepares a ZIP archive that contains the specified files.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('json', toStandardSchemaV1(FilesDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/files/:fileId',
    describeRoute({
      description: 'Returns details of a file.',
      operationId: 'getFileById_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/getFileById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectFileDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns details of a file.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fileId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/files/:fileId/download/:fileName',
    describeRoute({
      description: 'Downloads a file content.',
      operationId: 'getFileContentById',
      responses: { default: { content: { 'multipart/form-data': {} }, description: 'Success' } },
      summary: 'Downloads a file content.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ fileId: Type.String(), fileName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/for-external-id/:externalProjectId',
    describeRoute({
      description: 'Returns project details.',
      operationId: 'getByExternalId_1',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectDTOv2Schema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns project details.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ externalProjectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId',
    describeRoute({
      description:
        'Returns project details. If the specified project ID refers to Classic Project, 400 Bad Request is returned instead.',
      operationId: 'getById_9',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectDTOv2Schema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns project details.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/addJob',
    describeRoute({
      operationId: 'addJobToProcess',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(CATToolProjectDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns process id.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/catToolProject',
    describeRoute({
      operationId: 'getCATToolProjectInfo',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(CATToolProjectDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns if cat tool project is created or queued.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/clientContacts',
    describeRoute({
      description: 'Returns Client Contacts information for a project',
      operationId: 'getContacts_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v2/projects/getClientContacts.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(SmartContactsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns Client Contacts information for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientContacts',
    describeRoute({
      description: 'Updates Client Contacts for a project.',
      operationId: 'updateContacts_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v2/projects/updateClientContacts.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(SmartContactsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates Client Contacts for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(SmartContactsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientDeadline',
    describeRoute({
      description: 'Updates Client Deadline for a project.',
      operationId: 'updateClientDeadline',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Client Deadline for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientNotes',
    describeRoute({
      description: 'Updates Client Notes for a project.',
      operationId: 'updateClientNotes',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Client Notes for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/clientReferenceNumber',
    describeRoute({
      description: 'Updates Client Reference Number for a project.',
      operationId: 'updateClientReferenceNumber',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Client Reference Number for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/customFields',
    describeRoute({
      description: 'Returns a list of custom field keys and values for a project.',
      operationId: 'getCustomFields_8',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of custom field keys and values for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/customFields/:key',
    describeRoute({
      description: 'Updates a custom field with a specified key in a project',
      operationId: 'updateCustomField_2',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates a custom field with a specified key in a project',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String(), key: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SmartCustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files',
    describeRoute({
      description:
        'Returns list of files in a project. Only files added to the project (i.e. files that have assigned category and languages) are listed.',
      operationId: 'getFiles',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/getFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectFileDtoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of files in a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/files/add',
    describeRoute({
      description:
        'Adds files to the project as added by PM. The files have to be uploaded beforehand (see "POST /v2/projects/{projectId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFiles_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Adds files to the project as added by PM.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(FileCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addExternalLink',
    describeRoute({
      operationId: 'addExternalFileLinks',
      responses: {
        default: {
          content: { 'application/json;charset=UTF-8': {} },
          description: 'default response',
        },
      },
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(ExternalFileDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/addLink',
    describeRoute({
      description:
        'Adds file links to the project as added by PM. The following properties can be specified for each file link:<ul><li>url (required, 400 Bad Request is returned otherwise)</li><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFileLinks_1',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/addFileLinks.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilesDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds file links to the project as added by PM.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(FileLinkCategorizationsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/files/deliverable',
    describeRoute({
      description:
        'Returns list of files in a project, that are ready to be delivered to client. A file is considered deliverable to client when all of the following criteria are met:<ul><li>the file was added to a job in the last step in the process</li><li>the file is marked as verified (if it was added in a verification step and the file is verifiable, according to its category)</li><li>the job is finished (has Ready status)</li></ul>',
      operationId: 'getDeliverableFiles',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v2/projects/getDeliverableFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectFileDtoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of files in a project, that are ready to be delivered to client.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/files/upload',
    describeRoute({
      description:
        'Uploads file to the project as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/projects/{projectId}/files/add" operation',
      operationId: 'uploadFile_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/uploadFile.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FileDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Uploads file to the project as a file uploaded by PM.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('form', toStandardSchemaV1(FileToUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/finance',
    describeRoute({
      description: 'Returns finance information for a project.',
      operationId: 'getFinance_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/getFinance.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FinanceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns finance information for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/payables',
    describeRoute({
      description: 'Adds a payable to a project.',
      operationId: 'createPayable_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/createPayable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PayableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a payable to a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(PayableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/payables/:payableId',
    describeRoute({
      description: 'Updates a payable.',
      operationId: 'updatePayable_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/updatePayable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PayableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a payable.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          payableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PayableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/payables/:payableId',
    describeRoute({
      description: 'Deletes a payable.',
      operationId: 'deletePayable_2',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a payable.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          payableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/projects/:projectId/finance/receivables',
    describeRoute({
      description: 'Adds a receivable to a project.',
      operationId: 'createReceivable_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/createReceivable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ReceivableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a receivable to a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(ReceivableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Updates a receivable.',
      operationId: 'updateReceivable_2',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/updateReceivable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ReceivableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a receivable.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          receivableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReceivableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/projects/:projectId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable_2',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a receivable.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          receivableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/internalNotes',
    describeRoute({
      description: 'Updates Internal Notes for a project.',
      operationId: 'updateInternalNotes',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Internal Notes for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/jobs',
    describeRoute({
      description: 'Returns list of jobs in a project.',
      operationId: 'getJobs',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/projects/getJobs.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(JobDtoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of jobs in a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/orderDate',
    describeRoute({
      description: 'Updates Order Date for a project.',
      operationId: 'updateOrderedOn',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Order Date for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/projects/:projectId/process',
    describeRoute({
      operationId: 'getProcessId',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              schema: resolver(toStandardSchemaV1(CATToolProjectDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns process id.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/sourceLanguage',
    describeRoute({
      description: 'Updates source language for a project.',
      operationId: 'updateSourceLanguage',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates source language for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(SourceLanguageDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/specialization',
    describeRoute({
      description: 'Updates specialization for a project.',
      operationId: 'updateSpecialization',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates specialization for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(SpecializationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/status',
    describeRoute({
      description:
        'Changes project status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>CANCELLED – available when the job has one of the following statuses: OPEN, STARTED</li></ul>',
      operationId: 'changeStatus_2',
      responses: { '204': { description: 'Success' } },
      summary: 'Changes project status if possible (400 Bad Request is returned otherwise).',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(ProjectStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/targetLanguages',
    describeRoute({
      description: 'Updates target languages for a project.',
      operationId: 'updateTargetLanguages',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates target languages for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(TargetLanguagesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/vendorInstructions',
    describeRoute({
      description:
        'Updates instructions for all vendors performing the jobs in a project. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
      operationId: 'updateVendorInstructions',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates instructions for all vendors performing the jobs in a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/projects/:projectId/volume',
    describeRoute({
      description: 'Updates volume for a project.',
      operationId: 'updateVolume',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates volume for a project.',
      tags: ['Projects (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator('json', toStandardSchemaV1(BigDecimalDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes',
    describeRoute({
      description:
        'Creates a new Smart Quote. If the specified service ID refers to Classic Quote, 400 Bad Request is returned instead.',
      operationId: 'create_7',
      responses: {
        '201': {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/createQuote.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(QuoteDTOv2Schema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new Smart Quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('json', toStandardSchemaV1(QuoteCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/files/archive',
    describeRoute({
      description: 'Prepares a ZIP archive that contains the specified files.',
      operationId: 'archive_1',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/archive.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FilesArchiveDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Prepares a ZIP archive that contains the specified files.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/files/:fileId',
    describeRoute({
      description: 'Returns details of a file.',
      operationId: 'getFileById_3',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getFileById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProjectFileDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns details of a file.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ fileId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/files/:fileId/download/:fileName',
    describeRoute({
      description: 'Downloads a file content.',
      operationId: 'getFileContentById_1',
      responses: {
        default: {
          content: {
            'multipart/form-data': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getFileContentById.json#responseBody',
                },
              },
            },
          },
          description: 'Success',
        },
      },
      summary: 'Downloads a file content.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ fileId: Type.String(), fileName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId',
    describeRoute({
      description:
        'Returns quote details. If the specified quote ID refers to Classic Quote, 400 Bad Request is returned instead.',
      operationId: 'getById_10',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(QuoteDTOv2Schema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns quote details.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/businessDays',
    describeRoute({
      description: 'Updates Business Days for a quote.',
      operationId: 'updateBusinessDays',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Business Days for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Integer())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/clientContacts',
    describeRoute({
      description: 'Returns Client Contacts information for a quote.',
      operationId: 'getContacts_3',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getClientContacts.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(SmartContactsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns Client Contacts information for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientContacts',
    describeRoute({
      description: 'Updates Client Contacts for a quote.',
      operationId: 'updateContacts_3',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v2/quotes/updateClientContacts.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(SmartContactsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates Client Contacts for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientNotes',
    describeRoute({
      description: 'Updates Client Notes for a quote.',
      operationId: 'updateClientNotes_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Client Notes for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/clientReferenceNumber',
    describeRoute({
      description: 'Updates Client Reference Number for a quote.',
      operationId: 'updateClientReferenceNumber_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Client Reference Number for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/customFields',
    describeRoute({
      description: 'Returns a list of custom field keys and values for a project.',
      operationId: 'getCustomFields_9',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of custom field keys and values for a project.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/customFields/:key',
    describeRoute({
      description: 'Updates a custom field with a specified key in a quote.',
      operationId: 'updateCustomField_3',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates a custom field with a specified key in a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ quoteId: Type.String(), key: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SmartCustomFieldDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/expectedDeliveryDate',
    describeRoute({
      description: 'Updates Expected Delivery Date for a quote.',
      operationId: 'updateExpectedDeliveryDate',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Expected Delivery Date for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/files',
    describeRoute({
      description:
        'Returns list of files in a quote. Only files added to the quote (i.e. files that have assigned category and languages) are listed.',
      operationId: 'getFiles_1',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getFiles.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectFileDtoSchema))),
            },
          },
          description: 'ok',
        },
      },
      summary: 'Returns list of files in a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/files/add',
    describeRoute({
      description:
        'Adds files to the quote as added by PM. The files have to be uploaded beforehand (see "POST v2/quotes/{quoteId}/files/upload" operation). The following properties can be specified for each file:<ul><li>category (required, 400 Bad Request is returned otherwise)</li><li>languageIds – when the file category depends on a list of languages</li><li>languageCombinationIds – when the file category depends on a list of language combinations</li></ul>',
      operationId: 'addFiles_2',
      responses: { '204': { description: 'Success' } },
      summary: 'Adds files to the quote as added by PM.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/files/upload',
    describeRoute({
      description:
        'Uploads file to the quote as a file uploaded by PM. Only one file can be uploaded at once. When the upload is finished the file has to be added by specifying its category and languages (see "PUT /v2/quotes/{quoteId}/files/add" operation).',
      operationId: 'uploadFile_3',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/uploadFile.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FileDtoSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Uploads file to the quote as a file uploaded by PM.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('form', toStandardSchemaV1(FileToUploadDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/finance',
    describeRoute({
      description: 'Returns finance information for a quote.',
      operationId: 'getFinance_3',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getFinance.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(FinanceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns finance information for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/payables',
    describeRoute({
      description: 'Adds a payable to a quote.',
      operationId: 'createPayable_3',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/createPayable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PayableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a payable to a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(PayableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    describeRoute({
      description: 'Updates a payable.',
      operationId: 'updatePayable_3',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/updatePayable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PayableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a payable.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          payableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PayableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/payables/:payableId',
    describeRoute({
      description: 'Deletes a payable.',
      operationId: 'deletePayable_3',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a payable.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          payableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/quotes/:quoteId/finance/receivables',
    describeRoute({
      description: 'Adds a receivable to a quote.',
      operationId: 'createReceivable_3',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/createReceivable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ReceivableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a receivable to a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(ReceivableCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Updates a receivable.',
      operationId: 'updateReceivable_3',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/updateReceivable.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ReceivableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a receivable.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          receivableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReceivableDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/quotes/:quoteId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable_3',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a receivable.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          receivableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/internalNotes',
    describeRoute({
      description: 'Updates Internal Notes for a quote.',
      operationId: 'updateInternalNotes_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Internal Notes for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/quotes/:quoteId/jobs',
    describeRoute({
      description: 'Returns list of jobs in a quote.',
      operationId: 'getJobs_1',
      responses: {
        default: {
          content: {
            'application/json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v2/quotes/getJobs.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(JobDtoSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns list of jobs in a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/quoteExpiry',
    describeRoute({
      description: 'Updates Quote Expiry Date for a quote.',
      operationId: 'updateQuoteExpiry',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates Quote Expiry Date for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(TimeDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/sourceLanguage',
    describeRoute({
      description: 'Updates source language for a quote.',
      operationId: 'updateSourceLanguage_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates source language for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(SourceLanguageDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/specialization',
    describeRoute({
      description: 'Updates specialization for a quote.',
      operationId: 'updateSpecialization_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates specialization for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(SpecializationDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/status',
    describeRoute({
      description:
        'Changes quote status if possible (400 Bad Request is returned otherwise). The status has to be specified using one of the following keys: <ul><li>PENDING – available when the job has one of the following statuses: REQUESTED, REJECTED</li><li>SENT – available when the job has one of the following statuses: PENDING</li><li>APPROVED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT, APPROVED_BY_CLIENT</li><li>REJECTED – available when the job has one of the following statuses: REQUESTED, PENDING, SENT</li></ul>',
      operationId: 'changeStatus_3',
      responses: { '204': { description: 'Success' } },
      summary: 'Changes quote status if possible (400 Bad Request is returned otherwise).',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(ProjectStatusDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/targetLanguages',
    describeRoute({
      description: 'Updates target languages for a quote.',
      operationId: 'updateTargetLanguages_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates target languages for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(TargetLanguagesDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/vendorInstructions',
    describeRoute({
      description:
        'Updates instructions for all vendors performing the jobs in a quote. See also "PUT /jobs/{jobId}/instructions" for updating instructions for a specific job in a project or quote.',
      operationId: 'updateVendorInstructions_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates instructions for all vendors performing the jobs in a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(StringDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/quotes/:quoteId/volume',
    describeRoute({
      description: 'Updates volume for a quote.',
      operationId: 'updateVolume_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Updates volume for a quote.',
      tags: ['Quotes (Smart)(v2)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(BigDecimalDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
