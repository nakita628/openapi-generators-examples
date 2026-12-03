import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  action: z
                    .enum([
                      'archiveFull',
                      'archiveGroups',
                      'archiveRules',
                      'archiveDirectives',
                      'archiveParameters',
                    ])
                    .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
                  data: z.object({
                    full: z.array(
                      z.object({
                        commiter: z.string().meta({ examples: ['Rudder system account'] }),
                        gitCommit: z
                          .string()
                          .meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
                        id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
                      }),
                    ),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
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
                z.object({
                  action: z
                    .enum([
                      'archiveFull',
                      'archiveGroups',
                      'archiveRules',
                      'archiveDirectives',
                      'archiveParameters',
                    ])
                    .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
                  data: z.object({
                    full: z.object({
                      commiter: z.string().meta({ examples: ['Rudder system account'] }),
                      gitCommit: z
                        .string()
                        .meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
                      id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
                    }),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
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
                z.object({
                  action: z
                    .enum([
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
                    ])
                    .meta({
                      description: 'The kind of the archive',
                      examples: ['archirestoreFullLatestCommitveFull'],
                    }),
                  data: z.object({
                    directive: z
                      .string()
                      .meta({ examples: ['Started'] })
                      .exactOptional(),
                    full: z
                      .string()
                      .meta({ examples: ['Started'] })
                      .exactOptional(),
                    groups: z
                      .string()
                      .meta({ examples: ['Started'] })
                      .exactOptional(),
                    parameters: z
                      .string()
                      .meta({ examples: ['Started'] })
                      .exactOptional(),
                    rules: z
                      .string()
                      .meta({ examples: ['Started'] })
                      .exactOptional(),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        archiveRestoreKind: z
          .enum(['latestArchive', 'latestCommit', 'archive ID'])
          .meta({
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            examples: ['latestCommit'],
          }),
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
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
          description: 'Success',
        },
      },
      summary: 'Get an archive as a ZIP',
      tags: ['System'],
    }),
    validator(
      'param',
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        commitId: z.string(),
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
                z.object({
                  action: z
                    .literal('getHealthcheckResult')
                    .meta({ description: 'The id of the action' }),
                  data: z.array(CheckSchema),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('getSystemInfo').meta({ description: 'The id of the action' }),
                  data: z
                    .object({
                      rudder: z.object({
                        'build-time': z.iso.date().meta({ examples: ['2019-03-25T10:11:23Z'] }),
                        'full-version': z.string().meta({ examples: ['6.0.4'] }),
                        'major-version': z.string().meta({ examples: ['6.0'] }),
                      }),
                    })
                    .meta({ description: 'Information about the service' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('purgeSoftware').meta({ description: 'The id of the action' }),
                  data: z.array(z.string().meta({ description: 'a success message.' })),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('regeneratePolicies')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ policies: z.literal('Started') }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('reloadAll').meta({ description: 'The id of the action' }),
                  data: z.object({
                    groups: z.literal('Started'),
                    techniques: z.literal('Started'),
                  }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('reloadGroups').meta({ description: 'The id of the action' }),
                  data: z.object({ groups: z.literal('Started') }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z
                    .literal('reloadTechniques')
                    .meta({ description: 'The id of the action' }),
                  data: z.object({ techniques: z.literal('Started') }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('getStatus').meta({ description: 'The id of the action' }),
                  data: z
                    .object({ global: z.literal('OK').exactOptional() })
                    .meta({ description: 'Status of the service' }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
                z.object({
                  action: z.literal('updatePolicies').meta({ description: 'The id of the action' }),
                  data: z.object({ policies: z.literal('Started') }),
                  result: z
                    .enum(['success', 'error'])
                    .meta({ description: 'Result of the request' }),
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
