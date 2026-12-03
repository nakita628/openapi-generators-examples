import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChangeEventSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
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

export const changeEventsHandler = new Hono()
  .get(
    '/change_events',
    describeRoute({
      tags: ['Change Events'],
      operationId: 'listChangeEvents',
      description:
        'List all of the existing Change Events.\n\nScoped OAuth requires: `change_events.read`\n',
      summary: 'List Change Events',
      responses: {
        '200': {
          description: 'The array of Change Events returned by the query.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ change_events: Type.Optional(Type.Array(ChangeEventSchema)) }),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    change_events: [
                      {
                        summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
                        id: '01BBYA6PEVW6A852BUO6QYUE7O',
                        timestamp: '2020-07-17T08:42:58Z',
                        type: 'change_event',
                        source: 'acme-build-pipeline-tool-default-i-9999',
                        integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                        services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                        custom_details: {
                          build_state: 'passed',
                          build_number: '2',
                          run_time: '1236s',
                        },
                        links: [
                          {
                            href: 'https://acme.pagerduty.dev/build/2',
                            text: 'View more details in Acme!',
                          },
                        ],
                      },
                      {
                        summary: 'Build Success - Increase snapshot create timeout to 15 seconds',
                        id: '01BBYA6PDIXPL8KO1HPIUL9CZN',
                        timestamp: '2020-07-17T07:42:58Z',
                        type: 'change_event',
                        source: 'acme-build-pipeline-tool-default-i-9999',
                        integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                        services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                        custom_details: {
                          build_state: 'passed',
                          build_number: '1',
                          run_time: '1233s',
                        },
                        links: [
                          {
                            href: 'https://acme.pagerduty.dev/build/1',
                            text: 'View more details in Acme!',
                          },
                        ],
                      },
                    ],
                    limit: null,
                    offset: null,
                    total: null,
                    more: false,
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
          offset: Type.Optional(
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
          total: Type.Optional(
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
          'team_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          'integration_ids[]': Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
          since: Type.Optional(
            Type.String({ format: 'date-time', pattern: 'YYYY-MM-DDThh:mm:ssZ' }),
          ),
          until: Type.Optional(
            Type.String({ format: 'date-time', pattern: 'YYYY-MM-DDThh:mm:ssZ' }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/change_events',
    describeRoute({
      summary: 'Create a Change Event',
      description:
        'Sending Change Events is documented as part of the V2 Events API. See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api).\n',
      operationId: 'createChangeEvent',
      tags: ['Change Events'],
      responses: {
        '202': {
          description:
            'See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api) in the V2 Events API reference.',
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/change_events/:id',
    describeRoute({
      tags: ['Change Events'],
      operationId: 'getChangeEvent',
      description:
        'Get details about an existing Change Event.\n\nScoped OAuth requires: `change_events.read`\n',
      summary: 'Get a Change Event',
      responses: {
        '200': {
          description: 'The Change Event requested.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ change_event: Type.Optional(ChangeEventSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    change_event: {
                      summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
                      timestamp: '2020-07-17T08:42:58Z',
                      type: 'change_event',
                      source: 'acme-build-pipeline-tool-default-i-9999',
                      integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                      services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                      custom_details: {
                        build_state: 'passed',
                        build_number: '2',
                        run_time: '1236s',
                      },
                      links: [
                        {
                          href: 'https://acme.pagerduty.dev/build/2',
                          text: 'View more details in Acme!',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/change_events/:id',
    describeRoute({
      summary: 'Update a Change Event',
      description:
        'Update an existing Change Event\n\nScoped OAuth requires: `change_events.write`\n',
      tags: ['Change Events'],
      operationId: 'updateChangeEvent',
      responses: {
        '200': {
          description: 'The Change Event that was updated.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ change_event: Type.Optional(ChangeEventSchema) })),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    change_event: {
                      summary: 'Build Success - Increase snapshot create timeout to 30 seconds',
                      timestamp: '2020-07-17T08:42:58Z',
                      type: 'change_event',
                      source: 'acme-build-pipeline-tool-default-i-9999',
                      integration: { id: 'PEYSGVF', type: 'inbound_integration_reference' },
                      services: [{ id: 'PEYSGRV', type: 'service_reference' }],
                      custom_details: {
                        build_state: 'passed',
                        build_number: '2',
                        run_time: '1236s',
                      },
                      links: [
                        {
                          href: 'https://acme.pagerduty.dev/build/2',
                          text: 'View more details in Acme!',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '400': ArgumentErrorResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(
            Type.String({ default: 'application/vnd.pagerduty+json;version=2' }),
          ),
          'content-type': Type.Optional(
            Type.Literal('application/json', { default: 'application/json' }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ change_event: ChangeEventSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
