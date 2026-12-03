import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  action: v.pipe(
                    v.picklist([
                      'archiveFull',
                      'archiveGroups',
                      'archiveRules',
                      'archiveDirectives',
                      'archiveParameters',
                    ]),
                    v.description('The kind of the archive'),
                    v.metadata({ examples: ['archiveFull'] }),
                  ),
                  data: v.object({
                    full: v.array(
                      v.object({
                        commiter: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Rudder system account'] }),
                        ),
                        gitCommit: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['2019-09-17_16-06-15.255'] }),
                        ),
                      }),
                    ),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(
                    v.picklist([
                      'archiveFull',
                      'archiveGroups',
                      'archiveRules',
                      'archiveDirectives',
                      'archiveParameters',
                    ]),
                    v.description('The kind of the archive'),
                    v.metadata({ examples: ['archiveFull'] }),
                  ),
                  data: v.object({
                    full: v.object({
                      commiter: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Rudder system account'] }),
                      ),
                      gitCommit: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
                      ),
                      id: v.pipe(v.string(), v.metadata({ examples: ['2019-09-17_16-06-15.255'] })),
                    }),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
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
                v.object({
                  action: v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('The kind of the archive'),
                    v.metadata({ examples: ['archirestoreFullLatestCommitveFull'] }),
                  ),
                  data: v.partial(
                    v.object({
                      directive: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
                      full: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
                      groups: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
                      parameters: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
                      rules: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
                    }),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        archiveRestoreKind: v.pipe(
          v.picklist(['latestArchive', 'latestCommit', 'archive ID']),
          v.description(
            'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
          ),
          v.metadata({ examples: ['latestCommit'] }),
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
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Success',
        },
      },
      summary: 'Get an archive as a ZIP',
      tags: ['System'],
    }),
    validator(
      'param',
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        commitId: v.string(),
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
                v.object({
                  action: v.pipe(
                    v.literal('getHealthcheckResult'),
                    v.description('The id of the action'),
                  ),
                  data: v.array(CheckSchema),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('getSystemInfo'), v.description('The id of the action')),
                  data: v.pipe(
                    v.object({
                      rudder: v.object({
                        'build-time': v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ),
                          v.metadata({ examples: ['2019-03-25T10:11:23Z'] }),
                        ),
                        'full-version': v.pipe(v.string(), v.metadata({ examples: ['6.0.4'] })),
                        'major-version': v.pipe(v.string(), v.metadata({ examples: ['6.0'] })),
                      }),
                    }),
                    v.description('Information about the service'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('purgeSoftware'), v.description('The id of the action')),
                  data: v.array(v.pipe(v.string(), v.description('a success message.'))),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('regeneratePolicies'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ policies: v.literal('Started') }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('reloadAll'), v.description('The id of the action')),
                  data: v.object({
                    groups: v.literal('Started'),
                    techniques: v.literal('Started'),
                  }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('reloadGroups'), v.description('The id of the action')),
                  data: v.object({ groups: v.literal('Started') }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('reloadTechniques'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ techniques: v.literal('Started') }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(v.literal('getStatus'), v.description('The id of the action')),
                  data: v.pipe(
                    v.partial(v.object({ global: v.literal('OK') })),
                    v.description('Status of the service'),
                  ),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
                v.object({
                  action: v.pipe(
                    v.literal('updatePolicies'),
                    v.description('The id of the action'),
                  ),
                  data: v.object({ policies: v.literal('Started') }),
                  result: v.pipe(
                    v.picklist(['success', 'error']),
                    v.description('Result of the request'),
                  ),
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
