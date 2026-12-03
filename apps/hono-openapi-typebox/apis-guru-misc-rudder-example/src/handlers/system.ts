import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CheckSchema } from '../components'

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

export const systemHandler = new Hono()
  .get(
    '/system/archives/:archiveKind',
    describeRoute({
      description: 'List configuration archives',
      operationId: 'listArchives',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Union(
                      [
                        Type.Literal('archiveFull'),
                        Type.Literal('archiveGroups'),
                        Type.Literal('archiveRules'),
                        Type.Literal('archiveDirectives'),
                        Type.Literal('archiveParameters'),
                      ],
                      { description: 'The kind of the archive', examples: ['archiveFull'] },
                    ),
                    data: Type.Object({
                      full: Type.Array(
                        Type.Object({
                          commiter: Type.String({ examples: ['Rudder system account'] }),
                          gitCommit: Type.String({
                            examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
                          }),
                          id: Type.String({ examples: ['2019-09-17_16-06-15.255'] }),
                        }),
                      ),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'List archives',
      tags: ['System'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          archiveKind: Type.Union(
            [
              Type.Literal('full'),
              Type.Literal('groups'),
              Type.Literal('rules'),
              Type.Literal('directives'),
              Type.Literal('parameters'),
            ],
            { examples: ['full'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind',
    describeRoute({
      description: 'Create new archive of the given kind',
      operationId: 'createArchive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Union(
                      [
                        Type.Literal('archiveFull'),
                        Type.Literal('archiveGroups'),
                        Type.Literal('archiveRules'),
                        Type.Literal('archiveDirectives'),
                        Type.Literal('archiveParameters'),
                      ],
                      { description: 'The kind of the archive', examples: ['archiveFull'] },
                    ),
                    data: Type.Object({
                      full: Type.Object({
                        commiter: Type.String({ examples: ['Rudder system account'] }),
                        gitCommit: Type.String({
                          examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
                        }),
                        id: Type.String({ examples: ['2019-09-17_16-06-15.255'] }),
                      }),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Create an archive',
      tags: ['System'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          archiveKind: Type.Union(
            [
              Type.Literal('full'),
              Type.Literal('groups'),
              Type.Literal('rules'),
              Type.Literal('directives'),
              Type.Literal('parameters'),
            ],
            { examples: ['full'] },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/archives/:archiveKind/restore/:archiveRestoreKind',
    describeRoute({
      description: 'Restore an archive of the given kind for the given moment',
      operationId: 'restoreArchive',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Union(
                      [
                        Type.Literal('restoreFullLatestArchive'),
                        Type.Literal('restoreGroupLatestArchive'),
                        Type.Literal('restoreRulesLatestArchive'),
                        Type.Literal('restoreDirectivesLatestArchive'),
                        Type.Literal('restoreParametersLatestArchive'),
                        Type.Literal('restoreFullLatestCommit'),
                        Type.Literal('restoreGroupLatestCommit'),
                        Type.Literal('restoreRulesLatestCommit'),
                        Type.Literal('restoreDirectivesLatestCommit'),
                        Type.Literal('restoreParametersLatestCommit'),
                        Type.Literal('archiveFullDateRestore'),
                        Type.Literal('archiveGroupDateRestore'),
                        Type.Literal('archiveRulesDateRestore'),
                        Type.Literal('archiveDirectivesDateRestore'),
                        Type.Literal('archiveParametersDateRestore'),
                      ],
                      {
                        description: 'The kind of the archive',
                        examples: ['archirestoreFullLatestCommitveFull'],
                      },
                    ),
                    data: Type.Object({
                      directive: Type.Optional(Type.String({ examples: ['Started'] })),
                      full: Type.Optional(Type.String({ examples: ['Started'] })),
                      groups: Type.Optional(Type.String({ examples: ['Started'] })),
                      parameters: Type.Optional(Type.String({ examples: ['Started'] })),
                      rules: Type.Optional(Type.String({ examples: ['Started'] })),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Restore an archive',
      tags: ['System'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          archiveKind: Type.Union(
            [
              Type.Literal('full'),
              Type.Literal('groups'),
              Type.Literal('rules'),
              Type.Literal('directives'),
              Type.Literal('parameters'),
            ],
            { examples: ['full'] },
          ),
          archiveRestoreKind: Type.Union(
            [
              Type.Literal('latestArchive'),
              Type.Literal('latestCommit'),
              Type.Literal('archive ID'),
            ],
            {
              description:
                'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
              examples: ['latestCommit'],
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/archives/:archiveKind/zip/:commitId',
    describeRoute({
      description: 'Get an archive of the given kind as a zip',
      operationId: 'getZipArchive',
      responses: {
        '200': {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Success',
        },
      },
      summary: 'Get an archive as a ZIP',
      tags: ['System'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          archiveKind: Type.Union(
            [
              Type.Literal('full'),
              Type.Literal('groups'),
              Type.Literal('rules'),
              Type.Literal('directives'),
              Type.Literal('parameters'),
            ],
            { examples: ['full'] },
          ),
          commitId: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/healthcheck',
    describeRoute({
      description: 'Run and get the result of all checks',
      operationId: 'getHealthcheckResult',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getHealthcheckResult', {
                      description: 'The id of the action',
                    }),
                    data: Type.Array(CheckSchema),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Healthcheck information',
        },
      },
      summary: 'Get healthcheck',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/info',
    describeRoute({
      description: 'Get information about the server version',
      operationId: 'getSystemInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getSystemInfo', { description: 'The id of the action' }),
                    data: Type.Object(
                      {
                        rudder: Type.Object({
                          'build-time': Type.String({
                            format: 'date',
                            examples: ['2019-03-25T10:11:23Z'],
                          }),
                          'full-version': Type.String({ examples: ['6.0.4'] }),
                          'major-version': Type.String({ examples: ['6.0'] }),
                        }),
                      },
                      { description: 'Information about the service' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Service information',
        },
      },
      summary: 'Get server information',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/maintenance/purgeSoftware',
    describeRoute({
      description: 'Start the software cleaning batch asynchronously.',
      operationId: 'purgeSoftware',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('purgeSoftware', { description: 'The id of the action' }),
                    data: Type.Array(Type.String({ description: 'a success message.' })),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Purge Software',
        },
      },
      summary: 'Trigger batch for cleaning unreferenced software',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/regenerate/policies',
    describeRoute({
      description: 'Trigger a full policy generation',
      operationId: 'regeneratePolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('regeneratePolicies', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ policies: Type.Literal('Started') }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Trigger a new policy generation',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/reload',
    describeRoute({
      description: 'Reload both techniques and dynamic groups',
      operationId: 'reloadAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('reloadAll', { description: 'The id of the action' }),
                    data: Type.Object({
                      groups: Type.Literal('Started'),
                      techniques: Type.Literal('Started'),
                    }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Service reload',
        },
      },
      summary: 'Reload both techniques and dynamic groups',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/reload/groups',
    describeRoute({
      description: 'Reload dynamic groups',
      operationId: 'reloadGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('reloadGroups', { description: 'The id of the action' }),
                    data: Type.Object({ groups: Type.Literal('Started') }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Service reload',
        },
      },
      summary: 'Reload dynamic groups',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/reload/techniques',
    describeRoute({
      description: 'Reload techniques from local technique library',
      operationId: 'reloadTechniques',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('reloadTechniques', {
                      description: 'The id of the action',
                    }),
                    data: Type.Object({ techniques: Type.Literal('Started') }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Service reload',
        },
      },
      summary: 'Reload techniques',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/status',
    describeRoute({
      description: 'Get information about current server status',
      operationId: 'getStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('getStatus', { description: 'The id of the action' }),
                    data: Type.Object(
                      { global: Type.Optional(Type.Literal('OK')) },
                      { description: 'Status of the service' },
                    ),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Service status',
        },
      },
      summary: 'Get server status',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/update/policies',
    describeRoute({
      description: 'Update configuration policies if needed',
      operationId: 'updatePolicies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    action: Type.Literal('updatePolicies', { description: 'The id of the action' }),
                    data: Type.Object({ policies: Type.Literal('Started') }),
                    result: Type.Union([Type.Literal('success'), Type.Literal('error')], {
                      description: 'Result of the request',
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Trigger update of policies',
      tags: ['System'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
