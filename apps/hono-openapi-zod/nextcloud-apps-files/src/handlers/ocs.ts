import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
} from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing',
    describeRoute({
      operationId: 'direct_editing-info',
      summary: 'Get the direct editing capabilities',
      tags: ['direct_editing'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Direct editing capabilities returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      editors: z.record(
                        z.string(),
                        z.object({
                          id: z.string(),
                          name: z.string(),
                          mimetypes: z.array(z.string()),
                          optionalMimetypes: z.array(z.string()),
                          secure: z.boolean(),
                        }),
                      ),
                      creators: z.record(
                        z.string(),
                        z.object({
                          id: z.string(),
                          editor: z.string(),
                          name: z.string(),
                          extension: z.string(),
                          templates: z.boolean(),
                          mimetypes: z.array(z.string()),
                        }),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/directEditing/templates/:editorId/:creatorId',
    describeRoute({
      operationId: 'direct_editing-templates',
      summary: 'Get the templates for direct editing',
      tags: ['direct_editing'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Templates returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      templates: z.record(
                        z.string(),
                        z.object({
                          id: z.string(),
                          title: z.string(),
                          preview: z.string().nullable(),
                          extension: z.string(),
                          mimetype: z.string(),
                        }),
                      ),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ editorId: z.string().min(1), creatorId: z.string().min(1) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/open',
    describeRoute({
      operationId: 'direct_editing-open',
      summary: 'Open a file for direct editing',
      tags: ['direct_editing'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'URL for direct editing returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Opening file is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        path: z.string().min(1).meta({ description: 'Path of the file' }),
        editorId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the editor' })
          .exactOptional(),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'ID of the file' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/directEditing/create',
    describeRoute({
      operationId: 'direct_editing-create',
      summary: 'Create a file for direct editing',
      tags: ['direct_editing'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'URL for direct editing returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Opening file is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        path: z.string().min(1).meta({ description: 'Path of the file' }),
        editorId: z.string().min(1).meta({ description: 'ID of the editor' }),
        creatorId: z.string().min(1).meta({ description: 'ID of the creator' }),
        templateId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates',
    describeRoute({
      operationId: 'template-list',
      summary: 'List the available templates',
      tags: ['template'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Available templates returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.array(TemplateFileCreatorWithTemplatesSchema),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/templates/fields/:fileId',
    describeRoute({
      operationId: 'template-list-template-fields',
      summary: 'List the fields for the template specified by the given file ID',
      tags: ['template'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Fields returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.record(z.string(), TemplateFieldSchema),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ fileId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/create',
    describeRoute({
      operationId: 'template-create',
      summary: 'Create a template',
      tags: ['template'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Template created successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TemplateFileSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Creating template is not allowed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        filePath: z.string().meta({ description: 'Path of the file' }),
        templatePath: z
          .string()
          .default('')
          .meta({ description: 'Name of the template' })
          .exactOptional(),
        templateType: z
          .string()
          .default('user')
          .meta({ description: 'Type of the template' })
          .exactOptional(),
        templateFields: z
          .array(TemplateFieldSchema)
          .default([])
          .meta({ description: 'Fields of the template' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/templates/path',
    describeRoute({
      operationId: 'template-path',
      summary: 'Initialize the template directory',
      tags: ['template'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Template directory initialized successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      template_path: z.string(),
                      templates: z.array(TemplateFileCreatorSchema),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Initializing the template directory is not allowed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        templatePath: z
          .string()
          .default('')
          .meta({ description: 'Path of the template directory' })
          .exactOptional(),
        copySystemTemplates: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to copy the system templates to the template directory' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership',
    describeRoute({
      operationId: 'transfer_ownership-transfer',
      summary: 'Transfer the ownership to another user',
      tags: ['transfer_ownership'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Ownership transferred successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Transferring ownership is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Transferring ownership is not allowed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        recipient: z.string().meta({ description: 'Username of the recipient' }),
        path: z.string().meta({ description: 'Path of the file' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    describeRoute({
      operationId: 'transfer_ownership-accept',
      summary: 'Accept an ownership transfer',
      tags: ['transfer_ownership'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Ownership transfer accepted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Accepting ownership transfer is not allowed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Ownership transfer not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files/api/v1/transferownership/:id',
    describeRoute({
      operationId: 'transfer_ownership-reject',
      summary: 'Reject an ownership transfer',
      tags: ['transfer_ownership'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Ownership transfer rejected successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Rejecting ownership transfer is not allowed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Ownership transfer not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor',
    describeRoute({
      operationId: 'open_local_editor-create',
      summary: 'Create a local editor',
      tags: ['open_local_editor'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Local editor returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      userId: z.string().nullable(),
                      pathHash: z.string(),
                      expirationTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                      token: z.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ path: z.string().min(1).meta({ description: 'Path of the file' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/openlocaleditor/:token',
    describeRoute({
      operationId: 'open_local_editor-validate',
      summary: 'Validate a local editor',
      tags: ['open_local_editor'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Local editor validated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      userId: z.string(),
                      pathHash: z.string(),
                      expirationTime: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                      token: z.string(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Local editor not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ token: z.string().min(1) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ path: z.string().min(1).meta({ description: 'Path of the file' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files/api/v1/folder-tree',
    describeRoute({
      operationId: 'api-get-folder-tree',
      summary: 'Returns the folder tree of the user',
      tags: ['api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Folder tree returned successfully',
          content: { 'application/json': { schema: resolver(FolderTreeSchema) } },
        },
        '400': {
          description: 'Invalid folder path',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(z.object({ message: z.string() })) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        path: z.string().default('/').exactOptional(),
        depth: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
        withParents: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/convert',
    describeRoute({
      operationId: 'conversion_api-convert',
      summary: 'Converts a file from one MIME type to another',
      tags: ['conversion_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'File was converted and written to the destination or temporary file',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      path: z.string(),
                      fileId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'The file to be converted was not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the file to be converted' }),
        targetMimeType: z
          .string()
          .meta({ description: 'The MIME type to which you want to convert the file' }),
        destination: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'The target path of the converted file. Written to a temporary file if left empty',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files/api/v1/opened',
    describeRoute({
      operationId: 'opened-opened',
      summary: 'Report that the current user opened a file or folder',
      description:
        'Clients call this when the user actually opens a node, not when they read its content (sync, previews, downloads). Apps can listen to it to know what the user works with. It is for statistics only: clients send it when they choose to, so it must not be relied on for access or auditing.',
      tags: ['opened'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Open reported',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'The file or folder was not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the opened file or folder' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
