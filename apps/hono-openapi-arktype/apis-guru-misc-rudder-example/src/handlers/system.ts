import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  action: type(
                    "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
                  ).describe('The kind of the archive'),
                  data: type({
                    full: type(
                      type({ commiter: 'string', gitCommit: 'string', id: 'string' }),
                    ).array(),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
      type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" }),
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
                type({
                  action: type(
                    "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
                  ).describe('The kind of the archive'),
                  data: type({
                    full: type({ commiter: 'string', gitCommit: 'string', id: 'string' }),
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
      type({ archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'" }),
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
                type({
                  action: type(
                    "'restoreFullLatestArchive' | 'restoreGroupLatestArchive' | 'restoreRulesLatestArchive' | 'restoreDirectivesLatestArchive' | 'restoreParametersLatestArchive' | 'restoreFullLatestCommit' | 'restoreGroupLatestCommit' | 'restoreRulesLatestCommit' | 'restoreDirectivesLatestCommit' | 'restoreParametersLatestCommit' | 'archiveFullDateRestore' | 'archiveGroupDateRestore' | 'archiveRulesDateRestore' | 'archiveDirectivesDateRestore' | 'archiveParametersDateRestore'",
                  ).describe('The kind of the archive'),
                  data: type({
                    'directive?': 'string',
                    'full?': 'string',
                    'groups?': 'string',
                    'parameters?': 'string',
                    'rules?': 'string',
                  }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
      type({
        archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
        archiveRestoreKind: type("'latestArchive' | 'latestCommit' | 'archive ID'").describe(
          'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
        ),
      }),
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: 'Success',
        },
      },
      summary: 'Get an archive as a ZIP',
      tags: ['System'],
    }),
    validator(
      'param',
      type({
        archiveKind: "'full' | 'groups' | 'rules' | 'directives' | 'parameters'",
        commitId: 'string',
      }),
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
                type({
                  action: type("'getHealthcheckResult'").describe('The id of the action'),
                  data: type(CheckSchema).array(),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'getSystemInfo'").describe('The id of the action'),
                  data: type({
                    rudder: type({
                      'build-time': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                      'full-version': 'string',
                      'major-version': 'string',
                    }),
                  }).describe('Information about the service'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'purgeSoftware'").describe('The id of the action'),
                  data: type(type('string').describe('a success message.')).array(),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'regeneratePolicies'").describe('The id of the action'),
                  data: type({ policies: "'Started'" }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'reloadAll'").describe('The id of the action'),
                  data: type({ groups: "'Started'", techniques: "'Started'" }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'reloadGroups'").describe('The id of the action'),
                  data: type({ groups: "'Started'" }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'reloadTechniques'").describe('The id of the action'),
                  data: type({ techniques: "'Started'" }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'getStatus'").describe('The id of the action'),
                  data: type({ 'global?': "'OK'" }).describe('Status of the service'),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
                type({
                  action: type("'updatePolicies'").describe('The id of the action'),
                  data: type({ policies: "'Started'" }),
                  result: type("'success' | 'error'").describe('Result of the request'),
                }),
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
