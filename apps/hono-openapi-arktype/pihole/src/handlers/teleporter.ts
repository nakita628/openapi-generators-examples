import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const teleporterHandler = new Hono()
  .get(
    '/teleporter',
    describeRoute({
      summary: 'Export Pi-hole settings',
      tags: ['Pi-hole configuration'],
      operationId: 'get_teleporter',
      description:
        "Request an archived copy of your Pi-hole's current configuration.\nAuthentication via header or cookie is required for the endpoint.\nThe archive contains the password hashes and the TOTP secret, so application sessions without `webserver.api.app_sudo` cannot export it.\n",
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/zip': { schema: resolver(type('File')) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'error?': type({
                      'key?': type('string').describe('Machine-readable error type'),
                      'message?': type('string').describe('Human-readable error message'),
                      'hint?': type('string | null').describe('Further details'),
                    }),
                  }).describe(
                    'Forbidden (the session is authenticated but not allowed to perform this action)',
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
              examples: {
                app_session: {
                  summary: 'Application session without sudo mode',
                  value: {
                    error: {
                      key: 'forbidden',
                      message: 'Unable to export configuration',
                      hint: 'The current app session is not allowed to export Pi-hole config settings (webserver.api.app_sudo is false)',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teleporter',
    describeRoute({
      summary: 'Import Pi-hole settings',
      tags: ['Pi-hole configuration'],
      operationId: 'post_teleporter',
      description:
        'Upload a Pi-hole Teleporter archive to (partially) restore from it. Note that this will overwrite your current configuration.\nAuthentication via header or cookie is required for the endpoint.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'files?': type('string[]').describe(
                      'Files (and gravity tables) imported from the archive',
                    ),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
              examples: {
                teleporter: {
                  value: {
                    files: [
                      'etc/pihole/pihole.toml',
                      'etc/pihole/gravity.db->group',
                      'etc/pihole/gravity.db->adlist',
                      'etc/pihole/gravity.db->adlist_by_group',
                    ],
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                invalid_file: {
                  summary: 'The uploaded file is not a Teleporter archive',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Invalid file',
                      hint: 'The uploaded file does not appear to be a valid Pi-hole Teleporter archive',
                    },
                    took: 0.003,
                  },
                },
                invalid_archive: {
                  summary: 'The archive could not be read',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Invalid request',
                      hint: 'Failed to parse received ZIP archive: failed finding central directory',
                    },
                    took: 0.003,
                  },
                },
                no_file: {
                  summary: 'No file in the form data',
                  value: {
                    error: { key: 'bad_request', message: 'No ZIP archive received', hint: null },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                app_session: {
                  summary: 'Application session without sudo mode',
                  value: {
                    error: {
                      key: 'forbidden',
                      message: 'Unable to change configuration (read-only)',
                      hint: 'The current app session is not allowed to modify Pi-hole config settings (webserver.api.app_sudo is false)',
                    },
                    took: 0.003,
                  },
                },
                cli_session: {
                  summary: 'CLI session',
                  value: {
                    error: {
                      key: 'forbidden',
                      message: 'Unable to change configuration (read-only)',
                      hint: 'The current CLI session is not allowed to modify Pi-hole config settings',
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'form',
      type({
        'file?': 'File',
        'import?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Import Pi-hole configuration'),
              'dhcp_leases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Import Pi-hole DHCP leases'),
              'gravity?': type({
                'group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's groups table"),
                'adlist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's adlist table"),
                'adlist_by_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's table relating adlist entries to groups"),
                'domainlist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's domainlist table"),
                'domainlist_by_group?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's table relating domainlist entries to groups"),
                'client?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's client table"),
                'client_by_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe("Import Pi-hole's table relating client entries to groups"),
              }),
            }),
          )
            .or('null')
            .describe('A JSON object of files to import. If omitted, all files will be imported.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
