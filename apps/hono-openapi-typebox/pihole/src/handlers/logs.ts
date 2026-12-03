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

export const logsHandler = new Hono()
  .get(
    '/logs/dnsmasq',
    describeRoute({
      summary: 'Get DNS log content',
      tags: ['FTL information'],
      operationId: 'get_dns_log',
      description:
        'This API hook returns content from the log of the embedded DNS resolver `dnsmasq`.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/ftl',
    describeRoute({
      summary: 'Get DNS log content',
      tags: ['FTL information'],
      operationId: 'get_ftl_log',
      description:
        'This API hook returns content from the log of FTL.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      log: Type.Optional(
                        Type.Array(
                          Type.Object({
                            timestamp: Type.Optional(
                              Type.Number({
                                description: 'Unix timestamp of log line creation (server time)',
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({ description: 'Log line content' }),
                            ),
                            prio: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'Log line priority (if available)' }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                          {
                            description: 'Request headers',
                            examples: [
                              [
                                {
                                  timestamp: 1611729969,
                                  message: 'started, version pi-hole-2.84 cachesize 10000',
                                },
                                { timestamp: 1611729969, message: 'reading /etc/resolv.conf' },
                                { timestamp: 1611729969, message: 'read /etc/hosts - 7 addresses' },
                                {
                                  timestamp: 1611729969,
                                  message: 'query[A] connectivity-check.ubuntu.com from 127.0.0.1',
                                },
                              ],
                            ],
                          },
                        ),
                      ),
                      nextID: Type.Optional(
                        Type.Integer({
                          description: 'Next ID to query if checking for new log lines',
                          examples: [229],
                        }),
                      ),
                      pid: Type.Optional(
                        Type.Integer({
                          description:
                            'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
                          examples: [2258],
                        }),
                      ),
                      file: Type.Optional(
                        Type.String({
                          description: 'Path to respective log file on disk',
                          examples: ['/var/log/pihole/pihole.log'],
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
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
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextID: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/webserver',
    describeRoute({
      summary: 'Get DNS log content',
      tags: ['FTL information'],
      operationId: 'get_webserver_log',
      description:
        'This API hook returns content from the log of the embedded CivetWeb HTTP server.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
