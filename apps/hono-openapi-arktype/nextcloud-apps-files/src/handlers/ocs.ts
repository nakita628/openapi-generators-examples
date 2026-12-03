import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      editors: type({
                        '[string]': type({
                          id: 'string',
                          name: 'string',
                          mimetypes: 'string[]',
                          optionalMimetypes: 'string[]',
                          secure: 'boolean',
                        }),
                      }),
                      creators: type({
                        '[string]': type({
                          id: 'string',
                          editor: 'string',
                          name: 'string',
                          extension: 'string',
                          templates: 'boolean',
                          mimetypes: 'string[]',
                        }),
                      }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      templates: type({
                        '[string]': type({
                          id: 'string',
                          title: 'string',
                          preview: 'string | null',
                          extension: 'string',
                          mimetype: 'string',
                        }),
                      }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ message: 'string' }) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        editorId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        creatorId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Opening file is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ message: 'string' }) }) }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ message: 'string' }) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
        'editorId?': type('string | null').describe('ID of the editor'),
        'fileId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('ID of the file'),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Opening file is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ message: 'string' }) }) }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                type({ ocs: type({ meta: OCSMetaSchema, data: type({ message: 'string' }) }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
        editorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ID of the editor'),
        creatorId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ID of the creator'),
        'templateId?': type('string | null').describe('ID of the template'),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type(TemplateFileCreatorWithTemplatesSchema).array(),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({ '[string]': TemplateFieldSchema }),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({ ocs: type({ meta: OCSMetaSchema, data: TemplateFileSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Creating template is not allowed',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        filePath: type('string').describe('Path of the file'),
        'templatePath?': type('string').describe('Name of the template'),
        'templateType?': type('string').describe('Type of the template'),
        'templateFields?': type(TemplateFieldSchema).array().describe('Fields of the template'),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      template_path: 'string',
                      templates: type(TemplateFileCreatorSchema).array(),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Initializing the template directory is not allowed',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'templatePath?': type('string').describe('Path of the template directory'),
        'copySystemTemplates?': type('boolean').describe(
          'Whether to copy the system templates to the template directory',
        ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '400': {
          description: 'Transferring ownership is not possible',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Transferring ownership is not allowed',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        recipient: type('string').describe('Username of the recipient'),
        path: type('string').describe('Path of the file'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Accepting ownership transfer is not allowed',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'Ownership transfer not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '403': {
          description: 'Rejecting ownership transfer is not allowed',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'Ownership transfer not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      userId: 'string | null',
                      pathHash: 'string',
                      expirationTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      token: 'string',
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
      }),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      userId: 'string',
                      pathHash: 'string',
                      expirationTime: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      token: 'string',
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'Local editor not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        path: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Path of the file'),
      }),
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
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
        },
        '404': {
          description: 'Folder not found',
          content: { 'application/json': { schema: resolver(type({ message: 'string' })) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'path?': 'string',
        'depth?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'withParents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
                type({
                  ocs: type({
                    meta: OCSMetaSchema,
                    data: type({
                      path: 'string',
                      fileId: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'The file to be converted was not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the file to be converted'),
        targetMimeType: type('string').describe(
          'The MIME type to which you want to convert the file',
        ),
        'destination?': type('string | null').describe(
          'The target path of the converted file. Written to a temporary file if left empty',
        ),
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
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
        '404': {
          description: 'The file or folder was not found',
          content: {
            'application/json': {
              schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      type({
        'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the opened file or folder'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
