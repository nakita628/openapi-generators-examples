import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ExtensionSchema,
  PaginationSchema,
  ArgumentErrorResponse,
  ForbiddenResponse,
  NotFoundResponse,
  PaymentRequiredResponse,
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

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'listExtensions',
      description:
        'List existing extensions.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      summary: 'List extensions',
      responses: {
        '200': {
          description: 'A paginated array of extensions.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    PaginationSchema,
                    Type.Object({ extensions: Type.Array(ExtensionSchema) }),
                  ]),
                ),
              ),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extensions: [
                      {
                        id: 'PPGPXHO',
                        self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                        endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                        name: 'My Webhook',
                        summary: 'My Webhook',
                        type: 'extension',
                        extension_schema: {
                          id: 'PJFWPEP',
                          type: 'extension_schema_reference',
                          summary: 'Generic Webhook',
                          self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                        },
                        extension_objects: [
                          {
                            id: 'PIJ90N7',
                            type: 'service_reference',
                            summary: 'My Application Service',
                            self: 'https://api.pagerduty.com/services/PIJ90N7',
                            html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                          },
                        ],
                      },
                    ],
                    limit: 25,
                    offset: 0,
                    more: false,
                    total: null,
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
          query: Type.Optional(Type.String()),
          extension_object_id: Type.Optional(Type.String()),
          extension_schema_id: Type.Optional(Type.String()),
          'include[]': Type.Optional(
            Type.Union([Type.Literal('extension_objects'), Type.Literal('extension_schemas')]),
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
    '/extensions',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'createExtension',
      description:
        'Create a new Extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      summary: 'Create an extension',
      responses: {
        '201': {
          description: 'The extension that was created',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ extension: ExtensionSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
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
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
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
    validator('json', toStandardSchemaV1(Type.Object({ extension: ExtensionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/:id',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'getExtension',
      description:
        'Get details about an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.read`\n',
      summary: 'Get an extension',
      responses: {
        '200': {
          description: 'The extension that was requested.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ extension: ExtensionSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                      temporarily_disabled: false,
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          'include[]': Type.Optional(
            Type.Union([
              Type.Literal('extension_schemas'),
              Type.Literal('extension_objects'),
              Type.Literal('temporarily_disabled'),
            ]),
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
  .put(
    '/extensions/:id',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'updateExtension',
      description:
        'Update an existing extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      summary: 'Update an extension',
      responses: {
        '200': {
          description: 'The extension that was updated.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ extension: ExtensionSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
                        },
                      ],
                    },
                  },
                },
              },
            },
          },
        },
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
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
    validator('json', toStandardSchemaV1(Type.Object({ extension: ExtensionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extensions/:id',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'deleteExtension',
      description:
        "Delete an existing extension.\n\nOnce the extension is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this extension.\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n",
      summary: 'Delete an extension',
      responses: {
        '204': { description: 'The extension was deleted successfully.' },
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
  .post(
    '/extensions/:id/enable',
    describeRoute({
      tags: ['Extensions'],
      operationId: 'enableExtension',
      description:
        'Enable an extension that is temporarily disabled. (This API does not require a request body.)\n\nExtensions are representations of Extension Schema objects that are attached to Services.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#extensions)\n\nScoped OAuth requires: `extensions.write`\n',
      summary: 'Enable an extension',
      responses: {
        '200': {
          description: 'The extension that was successfully enabled.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ extension: ExtensionSchema }))),
              examples: {
                response: {
                  summary: 'Response Example',
                  value: {
                    extension: {
                      id: 'PPGPXHO',
                      self: 'https://api.pagerduty.com/extensions/PPGPXHO',
                      endpoint_url: 'https://example.com/receive_a_pagerduty_webhook',
                      name: 'My Webhook',
                      summary: 'My Webhook',
                      type: 'extension',
                      extension_schema: {
                        id: 'PJFWPEP',
                        type: 'extension_schema_reference',
                        summary: 'Generic Webhook',
                        self: 'https://api.pagerduty.com/extension_schemas/PJFWPEP',
                      },
                      extension_objects: [
                        {
                          id: 'PIJ90N7',
                          type: 'service_reference',
                          summary: 'My Application Service',
                          self: 'https://api.pagerduty.com/services/PIJ90N7',
                          html_url: 'https://subdomain.pagerduty.com/service-directory/PIJ90N7',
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
