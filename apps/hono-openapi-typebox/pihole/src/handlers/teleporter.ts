import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
          content: { 'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        error: Type.Optional(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                description: 'Machine-readable error type',
                                examples: ['forbidden'],
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({
                                description: 'Human-readable error message',
                                examples: ['Unable to change configuration (read-only)'],
                              }),
                            ),
                            hint: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'Further details',
                                  examples: [
                                    'The current CLI session is not allowed to modify Pi-hole config settings',
                                  ],
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      },
                      {
                        description:
                          'Forbidden (the session is authenticated but not allowed to perform this action)',
                      },
                    ),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      files: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Files (and gravity tables) imported from the archive',
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1teleporterGetResponses403ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(Type.String()),
          import: Type.Optional(
            Type.Union([
              Type.Object(
                {
                  config: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  dhcp_leases: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  gravity: Type.Optional(
                    Type.Object({
                      group: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      adlist: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      adlist_by_group: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      domainlist: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      domainlist_by_group: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      client: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      client_by_group: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                    }),
                  ),
                },
                {
                  description:
                    'A JSON object of files to import. If omitted, all files will be imported.',
                },
              ),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
