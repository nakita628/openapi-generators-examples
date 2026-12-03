import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CheckSchema } from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literals([
                      'archiveFull',
                      'archiveGroups',
                      'archiveRules',
                      'archiveDirectives',
                      'archiveParameters',
                    ]).annotate({
                      description: 'The kind of the archive',
                      jsonSchemaExamples: ['archiveFull'],
                    }),
                    data: Schema.Struct({
                      full: Schema.Array(
                        Schema.Struct({
                          commiter: Schema.String.annotate({
                            jsonSchemaExamples: ['Rudder system account'],
                          }),
                          gitCommit: Schema.String.annotate({
                            jsonSchemaExamples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
                          }),
                          id: Schema.String.annotate({
                            jsonSchemaExamples: ['2019-09-17_16-06-15.255'],
                          }),
                        }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literals([
                      'archiveFull',
                      'archiveGroups',
                      'archiveRules',
                      'archiveDirectives',
                      'archiveParameters',
                    ]).annotate({
                      description: 'The kind of the archive',
                      jsonSchemaExamples: ['archiveFull'],
                    }),
                    data: Schema.Struct({
                      full: Schema.Struct({
                        commiter: Schema.String.annotate({
                          jsonSchemaExamples: ['Rudder system account'],
                        }),
                        gitCommit: Schema.String.annotate({
                          jsonSchemaExamples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
                        }),
                        id: Schema.String.annotate({
                          jsonSchemaExamples: ['2019-09-17_16-06-15.255'],
                        }),
                      }),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literals([
                      'restoreFullLatestArchive',
                      'restoreGroupLatestArchive',
                      'restoreRulesLatestArchive',
                      'restoreDirectivesLatestArchive',
                      'restoreParametersLatestArchive',
                      'restoreFullLatestCommit',
                      'restoreGroupLatestCommit',
                      'restoreRulesLatestCommit',
                      'restoreDirectivesLatestCommit',
                      'restoreParametersLatestCommit',
                      'archiveFullDateRestore',
                      'archiveGroupDateRestore',
                      'archiveRulesDateRestore',
                      'archiveDirectivesDateRestore',
                      'archiveParametersDateRestore',
                    ]).annotate({
                      description: 'The kind of the archive',
                      jsonSchemaExamples: ['archirestoreFullLatestCommitveFull'],
                    }),
                    data: Schema.Struct({
                      directive: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Started'] }),
                      ),
                      full: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Started'] }),
                      ),
                      groups: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Started'] }),
                      ),
                      parameters: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Started'] }),
                      ),
                      rules: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Started'] }),
                      ),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
          archiveRestoreKind: Schema.Literals([
            'latestArchive',
            'latestCommit',
            'archive ID',
          ]).annotate({
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            jsonSchemaExamples: ['latestCommit'],
          }),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get an archive as a ZIP',
      tags: ['System'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
          commitId: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getHealthcheckResult').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Array(CheckSchema),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getSystemInfo').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      rudder: Schema.Struct({
                        'build-time': Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ jsonSchemaExamples: ['2019-03-25T10:11:23Z'] }),
                        'full-version': Schema.String.annotate({ jsonSchemaExamples: ['6.0.4'] }),
                        'major-version': Schema.String.annotate({ jsonSchemaExamples: ['6.0'] }),
                      }),
                    }).annotate({ description: 'Information about the service' }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('purgeSoftware').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Array(
                      Schema.String.annotate({ description: 'a success message.' }),
                    ),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('regeneratePolicies').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ policies: Schema.Literal('Started') }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('reloadAll').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      groups: Schema.Literal('Started'),
                      techniques: Schema.Literal('Started'),
                    }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('reloadGroups').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ groups: Schema.Literal('Started') }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('reloadTechniques').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ techniques: Schema.Literal('Started') }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('getStatus').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({
                      global: Schema.optionalKey(Schema.Literal('OK')),
                    }).annotate({ description: 'Status of the service' }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    action: Schema.Literal('updatePolicies').annotate({
                      description: 'The id of the action',
                    }),
                    data: Schema.Struct({ policies: Schema.Literal('Started') }),
                    result: Schema.Literals(['success', 'error']).annotate({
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
