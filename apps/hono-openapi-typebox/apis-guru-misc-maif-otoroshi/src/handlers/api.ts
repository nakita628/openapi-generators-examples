import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiKeySchema,
  CertificateSchema,
  DataExporterConfigSchema,
  DeletedSchema,
  DoneSchema,
  ErrorTemplateSchema,
  GenericOauth2ModuleConfigSchema,
  GlobalConfigSchema,
  GlobalJwtVerifierSchema,
  GroupSchema,
  ImportExportSchema,
  InMemoryAuthModuleConfigSchema,
  LdapAuthModuleConfigSchema,
  OutageSchema,
  PatchSchema,
  QuotasSchema,
  ScriptSchema,
  ScriptCompilationResultSchema,
  ServiceSchema,
  SnowMonkeyConfigSchema,
  StatsSchema,
  TargetSchema,
  ValidationAuthoritySchema,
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

export const apiHandler = new Hono()
  .get(
    '/api/apikeys',
    describeRoute({
      deprecated: false,
      description: 'Get all api keys',
      operationId: 'allApiKeys',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ApiKeySchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all api keys',
      tags: ['apikeys'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auths',
    describeRoute({
      deprecated: false,
      description: 'Get all global auth. module configs',
      operationId: 'findAllGlobalAuthModules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Union([
                      LdapAuthModuleConfigSchema,
                      InMemoryAuthModuleConfigSchema,
                      GenericOauth2ModuleConfigSchema,
                    ]),
                  ),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all global auth. module configs',
      tags: ['auth-config'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auths',
    describeRoute({
      deprecated: false,
      description: 'Create one global auth. module config',
      operationId: 'createGlobalAuthModule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    LdapAuthModuleConfigSchema,
                    InMemoryAuthModuleConfigSchema,
                    GenericOauth2ModuleConfigSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create one global auth. module config',
      tags: ['auth-config'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auths/:id',
    describeRoute({
      deprecated: false,
      description: 'Get one global auth. module configs',
      operationId: 'findGlobalAuthModuleById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    LdapAuthModuleConfigSchema,
                    InMemoryAuthModuleConfigSchema,
                    GenericOauth2ModuleConfigSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get one global auth. module configs',
      tags: ['auth-config'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/auths/:id',
    describeRoute({
      deprecated: false,
      description: 'Update one global auth. module config',
      operationId: 'updateGlobalAuthModule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    LdapAuthModuleConfigSchema,
                    InMemoryAuthModuleConfigSchema,
                    GenericOauth2ModuleConfigSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one global auth. module config',
      tags: ['auth-config'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          LdapAuthModuleConfigSchema,
          InMemoryAuthModuleConfigSchema,
          GenericOauth2ModuleConfigSchema,
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/auths/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete one global auth. module config',
      operationId: 'deleteGlobalAuthModule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete one global auth. module config',
      tags: ['auth-config'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/auths/:id',
    describeRoute({
      deprecated: false,
      description: 'Update one global auth. module config',
      operationId: 'patchGlobalAuthModule',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    LdapAuthModuleConfigSchema,
                    InMemoryAuthModuleConfigSchema,
                    GenericOauth2ModuleConfigSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one global auth. module config',
      tags: ['auth-config'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/certificates',
    describeRoute({
      deprecated: false,
      description: 'Get all certificates',
      operationId: 'allCerts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CertificateSchema))),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all certificates',
      tags: ['certificates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/certificates',
    describeRoute({
      deprecated: false,
      description: 'Create one certificate',
      operationId: 'createCert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CertificateSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create one certificate',
      tags: ['certificates'],
    }),
    validator('json', toStandardSchemaV1(CertificateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/certificates/:id',
    describeRoute({
      deprecated: false,
      description: 'Get one certificate by id',
      operationId: 'oneCert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CertificateSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get one certificate by id',
      tags: ['certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/certificates/:id',
    describeRoute({
      deprecated: false,
      description: 'Update one certificate by id',
      operationId: 'putCert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CertificateSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one certificate by id',
      tags: ['certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(CertificateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/certificates/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete one certificate by id',
      operationId: 'deleteCert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete one certificate by id',
      tags: ['certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/certificates/:id',
    describeRoute({
      deprecated: false,
      description: 'Update one certificate by id',
      operationId: 'patchCert',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CertificateSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one certificate by id',
      tags: ['certificates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client-validators',
    describeRoute({
      deprecated: false,
      description: 'Get all validation authoritiess',
      operationId: 'findAllClientValidators',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ValidationAuthoritySchema))),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all validation authoritiess',
      tags: ['validation-authorities'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/client-validators',
    describeRoute({
      deprecated: false,
      description: 'Create one validation authorities',
      operationId: 'createClientValidator',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationAuthoritySchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create one validation authorities',
      tags: ['validation-authorities'],
    }),
    validator('json', toStandardSchemaV1(ValidationAuthoritySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/client-validators/:id',
    describeRoute({
      deprecated: false,
      description: 'Get one validation authorities by id',
      operationId: 'findClientValidatorById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationAuthoritySchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get one validation authorities by id',
      tags: ['validation-authorities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/client-validators/:id',
    describeRoute({
      deprecated: false,
      description: 'Update one validation authorities by id',
      operationId: 'updateClientValidator',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationAuthoritySchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one validation authorities by id',
      tags: ['validation-authorities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(ValidationAuthoritySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/client-validators/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete one validation authorities by id',
      operationId: 'deleteClientValidator',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete one validation authorities by id',
      tags: ['validation-authorities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/client-validators/:id',
    describeRoute({
      deprecated: false,
      description: 'Update one validation authorities by id',
      operationId: 'patchClientValidator',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationAuthoritySchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one validation authorities by id',
      tags: ['validation-authorities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs',
    describeRoute({
      deprecated: false,
      description: 'Get all data exporter configs',
      operationId: 'findAllDataExporters',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DataExporterConfigSchema))),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all data exporter configs',
      tags: ['data-exporter-configs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/data-exporter-configs',
    describeRoute({
      deprecated: false,
      description: 'Create a new data exporter config',
      operationId: 'createDataExporterConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataExporterConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a new data exporter config',
      tags: ['data-exporter-configs'],
    }),
    validator('json', toStandardSchemaV1(DataExporterConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/data-exporter-configs/_bulk',
    describeRoute({
      deprecated: false,
      description: 'Update a data exporter configs',
      operationId: 'updateBulkDataExporterConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.Boolean({ description: 'Data exporter id', examples: [true] }),
                        ),
                        status: Type.Optional(Type.Literal('200', { description: 'Status' })),
                        updated: Type.Optional(
                          Type.Boolean({
                            description: 'Whether the action was carried out correctly or not',
                            examples: [true],
                          }),
                        ),
                      },
                      { description: 'The bulk response' },
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a data exporter configs',
      tags: ['data-exporter-configs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/data-exporter-configs/_bulk',
    describeRoute({
      deprecated: false,
      description: 'Create a new data exporter configs',
      operationId: 'createBulkDataExporterConfigs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        created: Type.Optional(
                          Type.Boolean({
                            description: 'Whether the action was carried out correctly or not',
                            examples: [true],
                          }),
                        ),
                        id: Type.Optional(
                          Type.Boolean({ description: 'Data exporter id', examples: [true] }),
                        ),
                        status: Type.Optional(Type.Literal('201', { description: 'Status' })),
                      },
                      { description: 'The bulk response' },
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a new data exporter configs',
      tags: ['data-exporter-configs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/data-exporter-configs/_bulk',
    describeRoute({
      deprecated: false,
      description: 'Delete a data exporter config',
      operationId: 'deletebulkDataExporterConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        deleted: Type.Optional(
                          Type.Boolean({
                            description: 'Whether the action was carried out correctly or not',
                            examples: [true],
                          }),
                        ),
                        id: Type.Optional(
                          Type.Boolean({ description: 'Data exporter id', examples: [true] }),
                        ),
                        status: Type.Optional(Type.Literal('200', { description: 'Status' })),
                      },
                      { description: 'The bulk response' },
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete a data exporter config',
      tags: ['data-exporter-configs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/data-exporter-configs/_bulk',
    describeRoute({
      deprecated: false,
      description: 'Update a data exporter configs with a diff',
      operationId: 'patchBulkDataExporterConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.Boolean({ description: 'Data exporter id', examples: [true] }),
                        ),
                        status: Type.Optional(Type.Literal('200', { description: 'Status' })),
                        updated: Type.Optional(
                          Type.Boolean({
                            description: 'Whether the action was carried out correctly or not',
                            examples: [true],
                          }),
                        ),
                      },
                      { description: 'The bulk response' },
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a data exporter configs with a diff',
      tags: ['data-exporter-configs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs/_template',
    describeRoute({
      deprecated: false,
      description: 'Get all data exporter configs',
      operationId: 'DataExporterTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataExporterConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all data exporter configs',
      tags: ['data-exporter-configs'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ type: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/data-exporter-configs/:dataExporterConfigId',
    describeRoute({
      deprecated: false,
      description: 'Get a data exporter config',
      operationId: 'findDataExporterConfigById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataExporterConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a data exporter config',
      tags: ['data-exporter-configs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dataExporterConfigId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/data-exporter-configs/:dataExporterConfigId',
    describeRoute({
      deprecated: false,
      description: 'Update a data exporter config',
      operationId: 'updateDataExporterConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataExporterConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a data exporter config',
      tags: ['data-exporter-configs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dataExporterConfigId: Type.String() }))),
    validator('json', toStandardSchemaV1(DataExporterConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/data-exporter-configs/:dataExporterConfigId',
    describeRoute({
      deprecated: false,
      description: 'Delete a data exporter config',
      operationId: 'deleteDataExporterConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete a data exporter config',
      tags: ['data-exporter-configs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dataExporterConfigId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/data-exporter-configs/:dataExporterConfigId',
    describeRoute({
      deprecated: false,
      description: 'Update a data exporter config with a diff',
      operationId: 'patchDataExporterConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataExporterConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a data exporter config with a diff',
      tags: ['data-exporter-configs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dataExporterConfigId: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/globalconfig',
    describeRoute({
      deprecated: false,
      description: 'Get the full configuration of Otoroshi',
      operationId: 'globalConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get the full configuration of Otoroshi',
      tags: ['configuration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/globalconfig',
    describeRoute({
      deprecated: false,
      description: 'Update the global configuration',
      operationId: 'putGlobalConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update the global configuration',
      tags: ['configuration'],
    }),
    validator('json', toStandardSchemaV1(GlobalConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/globalconfig',
    describeRoute({
      deprecated: false,
      description: 'Update the global configuration with a diff',
      operationId: 'patchGlobalConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update the global configuration with a diff',
      tags: ['configuration'],
    }),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups',
    describeRoute({
      deprecated: false,
      description: 'Get all service groups',
      operationId: 'allServiceGroups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all service groups',
      tags: ['groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/groups',
    describeRoute({
      deprecated: false,
      description: 'Create a new service group',
      operationId: 'createGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a new service group',
      tags: ['groups'],
    }),
    validator('json', toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys',
    describeRoute({
      deprecated: false,
      description: 'Get all api keys for the group of a service',
      operationId: 'apiKeysFromGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ApiKeySchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all api keys for the group of a service',
      tags: ['apikeys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/groups/:groupId/apikeys',
    describeRoute({
      deprecated: false,
      description: 'Create a new api key for a group',
      operationId: 'createApiKeyFromGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a new api key for a group',
      tags: ['apikeys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ groupId: Type.String() }))),
    validator('json', toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Get an api key for a specified service group',
      operationId: 'apiKeyFromGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:groupId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Update an api key for a specified service group',
      operationId: 'updateApiKeyFromGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Delete an api key for a specified service group',
      operationId: 'deleteApiKeyFromGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:groupId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Update an api key for a specified service descriptor with a diff',
      operationId: 'patchApiKeyFromGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update an api key with a diff',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    describeRoute({
      deprecated: false,
      description: 'Get the quota state of an api key',
      operationId: 'apiKeyFromGroupQuotas',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuotasSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get the quota state of an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:groupId/apikeys/:clientId/quotas',
    describeRoute({
      deprecated: false,
      description: 'Reset the quota state of an api key',
      operationId: 'resetApiKeyFromGroupQuotas',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuotasSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Reset the quota state of an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ groupId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId',
    describeRoute({
      deprecated: false,
      description: 'Get a service group',
      operationId: 'serviceGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a service group',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/groups/:serviceGroupId',
    describeRoute({
      deprecated: false,
      description: 'Update a service group',
      operationId: 'updateGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a service group',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceGroupId: Type.String() }))),
    validator('json', toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/groups/:serviceGroupId',
    describeRoute({
      deprecated: false,
      description: 'Delete a service group',
      operationId: 'deleteGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete a service group',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/groups/:serviceGroupId',
    describeRoute({
      deprecated: false,
      description: 'Update a service group with a diff',
      operationId: 'patchGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a service group with a diff',
      tags: ['groups'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceGroupId: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/groups/:serviceGroupId/services',
    describeRoute({
      deprecated: false,
      description: 'Get all services descriptor for a group',
      operationId: 'serviceGroupServices',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ApiKeySchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all services descriptor for a group',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceGroupId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/import',
    describeRoute({
      deprecated: false,
      description: 'Import the full state of Otoroshi as a file',
      operationId: 'fullImportFromFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DoneSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Import the full state of Otoroshi as a file',
      tags: ['import'],
    }),
    validator('json', toStandardSchemaV1(ImportExportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/live',
    describeRoute({
      deprecated: false,
      description: 'Get global otoroshi stats',
      operationId: 'globalLiveStats',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatsSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get global otoroshi stats',
      tags: ['stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/live/:id',
    describeRoute({
      deprecated: false,
      description: 'Get live feed of global otoroshi stats (global) or for a service {id}',
      operationId: 'serviceLiveStats',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StatsSchema)) },
            'text/event-stream': { schema: resolver(toStandardSchemaV1(StatsSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get live feed of otoroshi stats',
      tags: ['stats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/otoroshi.json',
    describeRoute({
      deprecated: false,
      description: 'Export the full state of Otoroshi',
      operationId: 'fullExport',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImportExportSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Export the full state of Otoroshi',
      tags: ['import'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/otoroshi.json',
    describeRoute({
      deprecated: false,
      description: 'Import the full state of Otoroshi',
      operationId: 'fullImport',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DoneSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Import the full state of Otoroshi',
      tags: ['import'],
    }),
    validator('json', toStandardSchemaV1(ImportExportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scripts',
    describeRoute({
      deprecated: false,
      description: 'Get all scripts',
      operationId: 'findAllScripts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ScriptSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all scripts',
      tags: ['scripts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scripts',
    describeRoute({
      deprecated: false,
      description: 'Create a new script',
      operationId: 'createScript',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScriptSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a new script',
      tags: ['scripts'],
    }),
    validator('json', toStandardSchemaV1(ScriptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/scripts/_compile',
    describeRoute({
      deprecated: false,
      description: 'Compile a script',
      operationId: 'compileScript',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ScriptCompilationResultSchema)),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Compile a script',
      tags: ['scripts'],
    }),
    validator('json', toStandardSchemaV1(ScriptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/scripts/:scriptId',
    describeRoute({
      deprecated: false,
      description: 'Get a script',
      operationId: 'findScriptById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScriptSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a script',
      tags: ['scripts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scriptId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/scripts/:scriptId',
    describeRoute({
      deprecated: false,
      description: 'Update a script',
      operationId: 'updateScript',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScriptSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a script',
      tags: ['scripts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scriptId: Type.String() }))),
    validator('json', toStandardSchemaV1(ScriptSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/scripts/:scriptId',
    describeRoute({
      deprecated: false,
      description: 'Delete a script',
      operationId: 'deleteScript',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete a script',
      tags: ['scripts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scriptId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/scripts/:scriptId',
    describeRoute({
      deprecated: false,
      description: 'Update a script with a diff',
      operationId: 'patchScript',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScriptSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a script with a diff',
      tags: ['scripts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ scriptId: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services',
    describeRoute({
      deprecated: false,
      description: 'Get all services',
      operationId: 'allServices',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ServiceSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all services',
      tags: ['services'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services',
    describeRoute({
      deprecated: false,
      description: 'Create a new service descriptor',
      operationId: 'createService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a new service descriptor',
      tags: ['services'],
    }),
    validator('json', toStandardSchemaV1(ServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId',
    describeRoute({
      deprecated: false,
      description: 'Get a service descriptor',
      operationId: 'service',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a service descriptor',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId',
    describeRoute({
      deprecated: false,
      description: 'Update a service descriptor',
      operationId: 'updateService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a service descriptor',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(ServiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId',
    describeRoute({
      deprecated: false,
      description: 'Delete a service descriptor',
      operationId: 'deleteService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete a service descriptor',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId',
    describeRoute({
      deprecated: false,
      description: 'Update a service descriptor with a diff',
      operationId: 'patchService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ServiceSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a service descriptor with a diff',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys',
    describeRoute({
      deprecated: false,
      description: 'Get all api keys for the group of a service',
      operationId: 'apiKeys',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ApiKeySchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all api keys for the group of a service',
      tags: ['apikeys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/apikeys',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'createApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a new api key for a service',
      tags: ['apikeys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Get an api key for a specified service descriptor',
      operationId: 'apiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Update an api key for a specified service descriptor',
      operationId: 'updateApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ApiKeySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Delete an api key for a specified service descriptor',
      operationId: 'deleteApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/apikeys/:clientId',
    describeRoute({
      deprecated: false,
      description: 'Update an api key for a specified service descriptor with a diff',
      operationId: 'patchApiKey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiKeySchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update an api key with a diff',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/group',
    describeRoute({
      deprecated: false,
      description: 'Get the group of an api key',
      operationId: 'apiKeyGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get the group of an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    describeRoute({
      deprecated: false,
      description: 'Get the quota state of an api key',
      operationId: 'apiKeyQuotas',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuotasSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get the quota state of an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/apikeys/:clientId/quotas',
    describeRoute({
      deprecated: false,
      description: 'Reset the quota state of an api key',
      operationId: 'resetApiKeyQuotas',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(QuotasSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Reset the quota state of an api key',
      tags: ['apikeys'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ serviceId: Type.String(), clientId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/targets',
    describeRoute({
      deprecated: false,
      description: 'Get a service descriptor targets',
      operationId: 'serviceTargets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TargetSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a service descriptor targets',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/targets',
    describeRoute({
      deprecated: false,
      description: 'Add a target to a service descriptor',
      operationId: 'serviceAddTarget',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TargetSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Add a target to a service descriptor',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(TargetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/targets',
    describeRoute({
      deprecated: false,
      description: 'Delete a service descriptor target',
      operationId: 'serviceDeleteTarget',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TargetSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete a service descriptor target',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/services/:serviceId/targets',
    describeRoute({
      deprecated: false,
      description: 'Update a service descriptor targets',
      operationId: 'updateServiceTargets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(TargetSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update a service descriptor targets',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/services/:serviceId/template',
    describeRoute({
      deprecated: false,
      description: 'Get a service descriptor error template',
      operationId: 'serviceTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorTemplateSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get a service descriptor error template',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/services/:serviceId/template',
    describeRoute({
      deprecated: false,
      description: 'Update an error template to a service descriptor',
      operationId: 'updateServiceTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorTemplateSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update an error template to a service descriptor',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(ErrorTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/services/:serviceId/template',
    describeRoute({
      deprecated: false,
      description: 'Update a service descriptor targets',
      operationId: 'createServiceTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorTemplateSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create a service descriptor error template',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    validator('json', toStandardSchemaV1(ErrorTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/services/:serviceId/template',
    describeRoute({
      deprecated: false,
      description: 'Delete a service descriptor error template',
      operationId: 'deleteServiceTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete a service descriptor error template',
      tags: ['services'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ serviceId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/snowmonkey/_start',
    describeRoute({
      deprecated: false,
      description: 'Start the Snow Monkey',
      operationId: 'startSnowMonkey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DoneSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Start the Snow Monkey',
      tags: ['snowmonkey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/snowmonkey/_stop',
    describeRoute({
      deprecated: false,
      description: 'Stop the Snow Monkey',
      operationId: 'stopSnowMonkey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DoneSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Stop the Snow Monkey',
      tags: ['snowmonkey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/snowmonkey/config',
    describeRoute({
      deprecated: false,
      description: 'Get current Snow Monkey config',
      operationId: 'getSnowMonkeyConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnowMonkeyConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get current Snow Monkey config',
      tags: ['snowmonkey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/snowmonkey/config',
    describeRoute({
      deprecated: false,
      description: 'Update current Snow Monkey config',
      operationId: 'updateSnowMonkey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnowMonkeyConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update current Snow Monkey config',
      tags: ['snowmonkey'],
    }),
    validator('json', toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/snowmonkey/config',
    describeRoute({
      deprecated: false,
      description: 'Update current Snow Monkey config',
      operationId: 'patchSnowMonkey',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnowMonkeyConfigSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update current Snow Monkey config',
      tags: ['snowmonkey'],
    }),
    validator('json', toStandardSchemaV1(GroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/snowmonkey/outages',
    describeRoute({
      deprecated: false,
      description: 'Get all current Snow Monkey ourages',
      operationId: 'getSnowMonkeyOutages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(OutageSchema))) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all current Snow Monkey ourages',
      tags: ['snowmonkey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/snowmonkey/outages',
    describeRoute({
      deprecated: false,
      description: 'Reset Snow Monkey Outages for the day',
      operationId: 'resetSnowMonkey',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DoneSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Reset Snow Monkey Outages for the day',
      tags: ['snowmonkey'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/verifiers',
    describeRoute({
      deprecated: false,
      description: 'Get all global JWT verifiers',
      operationId: 'findAllGlobalJwtVerifiers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GlobalJwtVerifierSchema))),
            },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get all global JWT verifiers',
      tags: ['jwt-verifiers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/verifiers',
    describeRoute({
      deprecated: false,
      description: 'Create one global JWT verifiers',
      operationId: 'createGlobalJwtVerifier',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalJwtVerifierSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Create one global JWT verifiers',
      tags: ['jwt-verifiers'],
    }),
    validator('json', toStandardSchemaV1(GlobalJwtVerifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/verifiers/:verifierId',
    describeRoute({
      deprecated: false,
      description: 'Get one global JWT verifiers',
      operationId: 'findGlobalJwtVerifiersById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalJwtVerifierSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Get one global JWT verifiers',
      tags: ['jwt-verifiers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verifierId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/verifiers/:verifierId',
    describeRoute({
      deprecated: false,
      description: 'Update one global JWT verifiers',
      operationId: 'updateGlobalJwtVerifier',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalJwtVerifierSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one global JWT verifiers',
      tags: ['jwt-verifiers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verifierId: Type.String() }))),
    validator('json', toStandardSchemaV1(GlobalJwtVerifierSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/verifiers/:verifierId',
    describeRoute({
      deprecated: false,
      description: 'Delete one global JWT verifiers',
      operationId: 'deleteGlobalJwtVerifier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeletedSchema)) } },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Delete one global JWT verifiers',
      tags: ['jwt-verifiers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verifierId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/verifiers/:verifierId',
    describeRoute({
      deprecated: false,
      description: 'Update one global JWT verifiers',
      operationId: 'patchGlobalJwtVerifier',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalJwtVerifierSchema)) },
          },
          description: 'Successful operation',
        },
        '400': {
          description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
        },
        '401': {
          description:
            "You have to provide an Api Key. Api Key can be passed with 'Otoroshi-Client-Id' and 'Otoroshi-Client-Secret' headers, or use basic http authentication",
        },
        '404': { description: 'Resource not found or does not exist' },
      },
      security: [{ otoroshi_auth: [] }],
      summary: 'Update one global JWT verifiers',
      tags: ['jwt-verifiers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ verifierId: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
