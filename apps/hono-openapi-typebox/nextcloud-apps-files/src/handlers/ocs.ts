import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        editors: Type.Record(
                          Type.String(),
                          Type.Object({
                            id: Type.String(),
                            name: Type.String(),
                            mimetypes: Type.Array(Type.String()),
                            optionalMimetypes: Type.Array(Type.String()),
                            secure: Type.Boolean(),
                          }),
                        ),
                        creators: Type.Record(
                          Type.String(),
                          Type.Object({
                            id: Type.String(),
                            editor: Type.String(),
                            name: Type.String(),
                            extension: Type.String(),
                            templates: Type.Boolean(),
                            mimetypes: Type.Array(Type.String()),
                          }),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        templates: Type.Record(
                          Type.String(),
                          Type.Object({
                            id: Type.String(),
                            title: Type.String(),
                            preview: Type.Union([Type.String(), Type.Null()]),
                            extension: Type.String(),
                            mimetype: Type.String(),
                          }),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          editorId: Type.String({ minLength: 1 }),
          creatorId: Type.String({ minLength: 1 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ url: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Opening file is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String({ minLength: 1, description: 'Path of the file' }),
          editorId: Type.Optional(
            Type.Union([
              Type.String({ description: 'ID of the editor', default: null }),
              Type.Null(),
            ]),
          ),
          fileId: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'ID of the file', default: null }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ url: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Opening file is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String({ minLength: 1, description: 'Path of the file' }),
          editorId: Type.String({ minLength: 1, description: 'ID of the editor' }),
          creatorId: Type.String({ minLength: 1, description: 'ID of the creator' }),
          templateId: Type.Optional(
            Type.Union([
              Type.String({ description: 'ID of the template', default: null }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(TemplateFileCreatorWithTemplatesSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Record(Type.String(), TemplateFieldSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          fileId: Codec(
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: TemplateFileSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Creating template is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          filePath: Type.String({ description: 'Path of the file' }),
          templatePath: Type.Optional(
            Type.String({ description: 'Name of the template', default: '' }),
          ),
          templateType: Type.Optional(
            Type.String({ description: 'Type of the template', default: 'user' }),
          ),
          templateFields: Type.Optional(
            Type.Array(TemplateFieldSchema, { description: 'Fields of the template', default: [] }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        template_path: Type.String(),
                        templates: Type.Array(TemplateFileCreatorSchema),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Initializing the template directory is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          templatePath: Type.Optional(
            Type.String({ description: 'Path of the template directory', default: '' }),
          ),
          copySystemTemplates: Type.Optional(
            Type.Boolean({
              description: 'Whether to copy the system templates to the template directory',
              default: false,
            }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Transferring ownership is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Transferring ownership is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          recipient: Type.String({ description: 'Username of the recipient' }),
          path: Type.String({ description: 'Path of the file' }),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Accepting ownership transfer is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Ownership transfer not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Rejecting ownership transfer is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Ownership transfer not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        userId: Type.Union([Type.String(), Type.Null()]),
                        pathHash: Type.String(),
                        expirationTime: Type.Integer(),
                        token: Type.String(),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ path: Type.String({ minLength: 1, description: 'Path of the file' }) }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        userId: Type.String(),
                        pathHash: Type.String(),
                        expirationTime: Type.Integer(),
                        token: Type.String(),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Local editor not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ token: Type.String({ minLength: 1 }) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ path: Type.String({ minLength: 1, description: 'Path of the file' }) }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FolderTreeSchema)) },
          },
        },
        '400': {
          description: 'Invalid folder path',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
            },
          },
        },
        '404': {
          description: 'Folder not found',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ message: Type.String() }))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(Type.String({ default: '/' })),
          depth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          withParents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ path: Type.String(), fileId: Type.Integer() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'The file to be converted was not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          fileId: Type.Integer({ description: 'ID of the file to be converted' }),
          targetMimeType: Type.String({
            description: 'The MIME type to which you want to convert the file',
          }),
          destination: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The target path of the converted file. Written to a temporary file if left empty',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'The file or folder was not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ fileId: Type.Integer({ description: 'ID of the opened file or folder' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
