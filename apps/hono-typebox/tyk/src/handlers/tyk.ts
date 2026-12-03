import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  APIDefinitionSchema,
  NewClientRequestSchema,
  PolicySchema,
  PolicyUpdateObjSchema,
  SessionStateSchema,
  TraceRequestSchema,
  TykVendorExtensionSchema,
} from '../components'

export const tykHandler = new Hono()
  .get('/tyk/apis', (c) => { throw new Error('Not implemented') })
  .post(
    '/tyk/apis',
    tbValidator(
      'query',
      Type.Object({
        base_api_id: Type.Optional(Type.String()),
        base_api_version_name: Type.Optional(Type.String()),
        new_version_name: Type.Optional(Type.String()),
        set_default: Type.Optional(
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
    tbValidator('json', APIDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tyk/apis/:apiID', tbValidator('param', Type.Object({ apiID: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tyk/apis/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator('json', APIDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/apis/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/:apiID/versions',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        searchText: Type.Optional(Type.String()),
        accessType: Type.Optional(Type.Union([Type.Literal('internal'), Type.Literal('external')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas',
    tbValidator('query', Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/apis/oas',
    tbValidator(
      'query',
      Type.Object({
        base_api_id: Type.Optional(Type.String()),
        base_api_version_name: Type.Optional(Type.String()),
        new_version_name: Type.Optional(Type.String()),
        set_default: Type.Optional(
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
    tbValidator(
      'json',
      Type.Intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator('query', Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/apis/oas/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator(
      'json',
      Type.Intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/apis/oas/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tyk/apis/oas/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        upstreamURL: Type.Optional(Type.String()),
        listenPath: Type.Optional(Type.String()),
        customDomain: Type.Optional(Type.String()),
        allowList: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        validateRequest: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mockResponse: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        authentication: Type.Optional(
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
    tbValidator('json', Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/:apiID/export',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator('query', Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/:apiID/versions',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        searchText: Type.Optional(Type.String()),
        accessType: Type.Optional(Type.Union([Type.Literal('internal'), Type.Literal('external')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/apis/oas/export',
    tbValidator('query', Type.Object({ mode: Type.Optional(Type.Literal('public')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/apis/oas/import',
    tbValidator(
      'query',
      Type.Object({
        upstreamURL: Type.Optional(Type.String()),
        listenPath: Type.Optional(Type.String()),
        customDomain: Type.Optional(Type.String()),
        allowList: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        validateRequest: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        mockResponse: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        authentication: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        base_api_id: Type.Optional(Type.String()),
        base_api_version_name: Type.Optional(Type.String()),
        new_version_name: Type.Optional(Type.String()),
        set_default: Type.Optional(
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
    tbValidator(
      'json',
      Type.Cyclic(
        {
          APIKeySecurityScheme: Type.Object(
            {
              type: Type.Literal('apiKey'),
              name: Type.String(),
              in: Type.Union([
                Type.Literal('header'),
                Type.Literal('query'),
                Type.Literal('cookie'),
              ]),
              description: Type.Optional(Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          AuthorizationCodeOAuthFlow: Type.Object(
            {
              authorizationUrl: Type.String(),
              tokenUrl: Type.String(),
              refreshUrl: Type.Optional(Type.String()),
              scopes: Type.Record(Type.String(), Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          ExternalDocumentation: Type.Object(
            { description: Type.Optional(Type.String()), url: Type.String() },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Example: Type.Object(
            {
              summary: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              value: Type.Optional(Type.Any()),
              externalValue: Type.Optional(Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          ExampleXORExamples: Type.Any({
            description: 'Example and examples are mutually exclusive',
          }),
          Reference: Type.Object(
            {},
            { patternProperties: { '^\\$ref$': Type.String() }, required: ['$ref'] },
          ),
          Discriminator: Type.Object({
            propertyName: Type.String(),
            mapping: Type.Optional(Type.Record(Type.String(), Type.String())),
          }),
          XML: Type.Object(
            {
              name: Type.Optional(Type.String()),
              namespace: Type.Optional(Type.String({ format: 'uri' })),
              prefix: Type.Optional(Type.String()),
              attribute: Type.Optional(Type.Boolean({ default: false })),
              wrapped: Type.Optional(Type.Boolean({ default: false })),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          SchemaXORContent: Type.Union(
            [
              Type.Any(),
              Type.Intersect([Type.Any(), Type.Any(), Type.Any(), Type.Any(), Type.Any()], {
                description: 'Some properties are not allowed if content is present',
              }),
            ],
            { description: 'Schema and content are mutually exclusive, at least one is required' },
          ),
          Header: Type.Intersect([Type.Ref('ExampleXORExamples'), Type.Ref('SchemaXORContent')], {
            patternProperties: { '^x-': Type.Any() },
          }),
          Encoding: Type.Object(
            {
              contentType: Type.Optional(Type.String()),
              headers: Type.Optional(
                Type.Record(Type.String(), Type.Union([Type.Ref('Header'), Type.Ref('Reference')])),
              ),
              style: Type.Optional(
                Type.Union([
                  Type.Literal('form'),
                  Type.Literal('spaceDelimited'),
                  Type.Literal('pipeDelimited'),
                  Type.Literal('deepObject'),
                ]),
              ),
              explode: Type.Optional(Type.Boolean()),
              allowReserved: Type.Optional(Type.Boolean({ default: false })),
            },
            { additionalProperties: false },
          ),
          MediaType: Type.Intersect([Type.Ref('ExampleXORExamples')], {
            patternProperties: { '^x-': Type.Any() },
          }),
          ParameterLocation: Type.Union(
            [
              Type.Object(
                {
                  in: Type.Optional(Type.Literal('path')),
                  style: Type.Optional(
                    Type.Union(
                      [Type.Literal('matrix'), Type.Literal('label'), Type.Literal('simple')],
                      { default: 'simple' },
                    ),
                  ),
                  required: Type.Literal(true),
                },
                { description: 'Parameter in path' },
              ),
              Type.Object(
                {
                  in: Type.Optional(Type.Literal('query')),
                  style: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('form'),
                        Type.Literal('spaceDelimited'),
                        Type.Literal('pipeDelimited'),
                        Type.Literal('deepObject'),
                      ],
                      { default: 'form' },
                    ),
                  ),
                },
                { description: 'Parameter in query' },
              ),
              Type.Object(
                {
                  in: Type.Optional(Type.Literal('header')),
                  style: Type.Optional(Type.Literal('simple', { default: 'simple' })),
                },
                { description: 'Parameter in header' },
              ),
              Type.Object(
                {
                  in: Type.Optional(Type.Literal('cookie')),
                  style: Type.Optional(Type.Literal('form', { default: 'form' })),
                },
                { description: 'Parameter in cookie' },
              ),
            ],
            { description: 'Parameter location' },
          ),
          Parameter: Type.Intersect(
            [
              Type.Ref('ExampleXORExamples'),
              Type.Ref('SchemaXORContent'),
              Type.Ref('ParameterLocation'),
            ],
            { patternProperties: { '^x-': Type.Any() } },
          ),
          RequestBody: Type.Object(
            {
              description: Type.Optional(Type.String()),
              content: Type.Record(Type.String(), Type.Ref('MediaType')),
              required: Type.Optional(Type.Boolean({ default: false })),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          ServerVariable: Type.Object(
            {
              enum: Type.Optional(Type.Array(Type.String())),
              default: Type.String(),
              description: Type.Optional(Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Server: Type.Object(
            {
              url: Type.String(),
              description: Type.Optional(Type.String()),
              variables: Type.Optional(Type.Record(Type.String(), Type.Ref('ServerVariable'))),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Link: Type.Object(
            {
              operationId: Type.Optional(Type.String()),
              operationRef: Type.Optional(Type.String()),
              parameters: Type.Optional(Type.Record(Type.String(), Type.Any())),
              requestBody: Type.Optional(Type.Any()),
              description: Type.Optional(Type.String()),
              server: Type.Optional(Type.Ref('Server')),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Response: Type.Object(
            {
              description: Type.String(),
              headers: Type.Optional(
                Type.Record(Type.String(), Type.Union([Type.Ref('Header'), Type.Ref('Reference')])),
              ),
              content: Type.Optional(Type.Record(Type.String(), Type.Ref('MediaType'))),
              links: Type.Optional(
                Type.Record(Type.String(), Type.Union([Type.Ref('Link'), Type.Ref('Reference')])),
              ),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Responses: Type.Object(
            { default: Type.Optional(Type.Union([Type.Ref('Response'), Type.Ref('Reference')])) },
            {
              additionalProperties: false,
              minProperties: 1,
              patternProperties: {
                '^[1-5](?:\\d{2}|XX)$': Type.Union([Type.Ref('Response'), Type.Ref('Reference')]),
                '^x-': Type.Any(),
              },
            },
          ),
          SecurityRequirement: Type.Record(Type.String(), Type.Array(Type.String())),
          Operation: Type.Object(
            {
              tags: Type.Optional(Type.Array(Type.String())),
              summary: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              externalDocs: Type.Optional(Type.Ref('ExternalDocumentation')),
              operationId: Type.Optional(Type.String()),
              parameters: Type.Optional(
                Type.Array(Type.Union([Type.Ref('Parameter'), Type.Ref('Reference')]), {
                  uniqueItems: true,
                }),
              ),
              requestBody: Type.Optional(
                Type.Union([Type.Ref('RequestBody'), Type.Ref('Reference')]),
              ),
              responses: Type.Ref('Responses'),
              callbacks: Type.Optional(
                Type.Record(
                  Type.String(),
                  Type.Union([Type.Ref('Callback'), Type.Ref('Reference')]),
                ),
              ),
              deprecated: Type.Optional(Type.Boolean({ default: false })),
              security: Type.Optional(Type.Array(Type.Ref('SecurityRequirement'))),
              servers: Type.Optional(Type.Array(Type.Ref('Server'))),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          PathItem: Type.Object(
            {
              $ref: Type.Optional(Type.String()),
              summary: Type.Optional(Type.String()),
              description: Type.Optional(Type.String()),
              servers: Type.Optional(Type.Array(Type.Ref('Server'))),
              parameters: Type.Optional(
                Type.Array(Type.Union([Type.Ref('Parameter'), Type.Ref('Reference')]), {
                  uniqueItems: true,
                }),
              ),
            },
            {
              additionalProperties: false,
              patternProperties: {
                '^(get|put|post|delete|options|head|patch|trace)$': Type.Ref('Operation'),
                '^x-': Type.Any(),
              },
            },
          ),
          Callback: Type.Object(
            {},
            {
              additionalProperties: Type.Ref('PathItem'),
              patternProperties: { '^x-': Type.Any() },
            },
          ),
          ClientCredentialsFlow: Type.Object(
            {
              tokenUrl: Type.String(),
              refreshUrl: Type.Optional(Type.String()),
              scopes: Type.Record(Type.String(), Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          HTTPSecurityScheme: Type.Union([
            Type.Object(
              { scheme: Type.Optional(Type.String({ pattern: '^[Bb][Ee][Aa][Rr][Ee][Rr]$' })) },
              { description: 'Bearer' },
            ),
            Type.Any({ description: 'Non Bearer' }),
          ]),
          ImplicitOAuthFlow: Type.Object(
            {
              authorizationUrl: Type.String(),
              refreshUrl: Type.Optional(Type.String()),
              scopes: Type.Record(Type.String(), Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          PasswordOAuthFlow: Type.Object(
            {
              tokenUrl: Type.String(),
              refreshUrl: Type.Optional(Type.String()),
              scopes: Type.Record(Type.String(), Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          OAuthFlows: Type.Object(
            {
              implicit: Type.Optional(Type.Ref('ImplicitOAuthFlow')),
              password: Type.Optional(Type.Ref('PasswordOAuthFlow')),
              clientCredentials: Type.Optional(Type.Ref('ClientCredentialsFlow')),
              authorizationCode: Type.Optional(Type.Ref('AuthorizationCodeOAuthFlow')),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          OAuth2SecurityScheme: Type.Object(
            {
              type: Type.Literal('oauth2'),
              flows: Type.Ref('OAuthFlows'),
              description: Type.Optional(Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          OpenIdConnectSecurityScheme: Type.Object(
            {
              type: Type.Literal('openIdConnect'),
              openIdConnectUrl: Type.String(),
              description: Type.Optional(Type.String()),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          SecurityScheme: Type.Union([
            Type.Ref('APIKeySecurityScheme'),
            Type.Ref('HTTPSecurityScheme'),
            Type.Ref('OAuth2SecurityScheme'),
            Type.Ref('OpenIdConnectSecurityScheme'),
          ]),
          Components: Type.Object(
            {
              schemas: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Schema'),
                        Type.Ref('Reference'),
                      ]),
                    },
                  },
                ),
              ),
              responses: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('Response'),
                      ]),
                    },
                  },
                ),
              ),
              parameters: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('Parameter'),
                      ]),
                    },
                  },
                ),
              ),
              examples: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('Example'),
                      ]),
                    },
                  },
                ),
              ),
              requestBodies: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('RequestBody'),
                      ]),
                    },
                  },
                ),
              ),
              headers: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('Header'),
                      ]),
                    },
                  },
                ),
              ),
              securitySchemes: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('SecurityScheme'),
                      ]),
                    },
                  },
                ),
              ),
              links: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('Link'),
                      ]),
                    },
                  },
                ),
              ),
              callbacks: Type.Optional(
                Type.Object(
                  {},
                  {
                    patternProperties: {
                      '^[a-zA-Z0-9\\.\\-_]+$': Type.Union([
                        Type.Ref('Reference'),
                        Type.Ref('Callback'),
                      ]),
                    },
                  },
                ),
              ),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Contact: Type.Object(
            {
              name: Type.Optional(Type.String()),
              url: Type.Optional(Type.String()),
              email: Type.Optional(Type.String({ format: 'email' })),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          License: Type.Object(
            { name: Type.String(), url: Type.Optional(Type.String()) },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Info: Type.Object(
            {
              title: Type.String(),
              description: Type.Optional(Type.String()),
              termsOfService: Type.Optional(Type.String()),
              contact: Type.Optional(Type.Ref('Contact')),
              license: Type.Optional(Type.Ref('License')),
              version: Type.String(),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Paths: Type.Object(
            {},
            {
              additionalProperties: false,
              patternProperties: { '^\\/': Type.Ref('PathItem'), '^x-': Type.Any() },
            },
          ),
          Tag: Type.Object(
            {
              name: Type.String(),
              description: Type.Optional(Type.String()),
              externalDocs: Type.Optional(Type.Ref('ExternalDocumentation')),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
          Schema: Type.Object(
            {
              title: Type.Optional(Type.String()),
              multipleOf: Type.Optional(Type.Number({ exclusiveMinimum: 0 })),
              maximum: Type.Optional(Type.Number()),
              exclusiveMaximum: Type.Optional(Type.Boolean({ default: false })),
              minimum: Type.Optional(Type.Number()),
              exclusiveMinimum: Type.Optional(Type.Boolean({ default: false })),
              maxLength: Type.Optional(Type.Integer({ minimum: 0 })),
              minLength: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
              pattern: Type.Optional(Type.String()),
              maxItems: Type.Optional(Type.Integer({ minimum: 0 })),
              minItems: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
              uniqueItems: Type.Optional(Type.Boolean({ default: false })),
              maxProperties: Type.Optional(Type.Integer({ minimum: 0 })),
              minProperties: Type.Optional(Type.Integer({ minimum: 0, default: 0 })),
              required: Type.Optional(
                Type.Array(Type.String(), { minItems: 1, uniqueItems: true }),
              ),
              enum: Type.Optional(Type.Array(Type.Any(), { minItems: 1 })),
              type: Type.Optional(
                Type.Union([
                  Type.Literal('array'),
                  Type.Literal('boolean'),
                  Type.Literal('integer'),
                  Type.Literal('number'),
                  Type.Literal('object'),
                  Type.Literal('string'),
                ]),
              ),
              not: Type.Optional(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
              allOf: Type.Optional(
                Type.Array(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
              ),
              oneOf: Type.Optional(
                Type.Array(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
              ),
              anyOf: Type.Optional(
                Type.Array(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
              ),
              items: Type.Optional(Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
              properties: Type.Optional(
                Type.Record(Type.String(), Type.Union([Type.Ref('Schema'), Type.Ref('Reference')])),
              ),
              additionalProperties: Type.Optional(
                Type.Union([Type.Ref('Schema'), Type.Ref('Reference'), Type.Boolean()], {
                  default: true,
                }),
              ),
              description: Type.Optional(Type.String()),
              format: Type.Optional(Type.String()),
              default: Type.Optional(Type.Any()),
              nullable: Type.Optional(Type.Boolean({ default: false })),
              discriminator: Type.Optional(Type.Ref('Discriminator')),
              readOnly: Type.Optional(Type.Boolean({ default: false })),
              writeOnly: Type.Optional(Type.Boolean({ default: false })),
              example: Type.Optional(Type.Any()),
              externalDocs: Type.Optional(Type.Ref('ExternalDocumentation')),
              deprecated: Type.Optional(Type.Boolean({ default: false })),
              xml: Type.Optional(Type.Ref('XML')),
            },
            { additionalProperties: false, patternProperties: { '^x-': Type.Any() } },
          ),
        },
        'Schema',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tyk/mcps', (c) => { throw new Error('Not implemented') })
  .post(
    '/tyk/mcps',
    tbValidator(
      'query',
      Type.Object({
        dryRun: Type.Optional(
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
        expand: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/mcps/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/mcps/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    tbValidator(
      'json',
      Type.Intersect([
        Paths1tyk1apis1oas1importPostRequestBodyContentApplication1jsonSchema,
        TykVendorExtensionSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/mcps/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/cache/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/cache/jwks/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/tyk/cache/jwks', (c) => { throw new Error('Not implemented') })
  .get(
    '/tyk/certs',
    tbValidator(
      'query',
      Type.Object({
        org_id: Type.Optional(Type.String()),
        mode: Type.Optional(Type.Literal('detailed')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/certs',
    tbValidator('query', Type.Object({ org_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/certs/:certID',
    tbValidator('param', Type.Object({ certID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/certs/:certID',
    tbValidator('param', Type.Object({ certID: Type.String() })),
    tbValidator('query', Type.Object({ org_id: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tyk/debug', tbValidator('json', TraceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/tyk/keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/tyk/keys',
    tbValidator(
      'query',
      Type.Object({
        hashed: Type.Optional(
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
    tbValidator('json', SessionStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        hashed: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        suppress_reset: Type.Optional(Type.Literal('1')),
        hashed: Type.Optional(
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
    tbValidator('json', SessionStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        suppress_reset: Type.Optional(Type.Literal('1')),
        hashed: Type.Optional(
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
    tbValidator('json', SessionStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        hashed: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tyk/keys/create', tbValidator('json', SessionStateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/tyk/keys/policy/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator('json', PolicyUpdateObjSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tyk/keys/preview', tbValidator('json', SessionStateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tyk/oauth/clients/:apiID',
    tbValidator('param', Type.Object({ apiID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/oauth/clients/:apiID/:keyName',
    tbValidator('param', Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/oauth/clients/:apiID/:keyName',
    tbValidator('param', Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    tbValidator('json', NewClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/oauth/clients/:apiID/:keyName',
    tbValidator('param', Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/oauth/clients/:apiID/:keyName/rotate',
    tbValidator('param', Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/oauth/clients/:apiID/:keyName/tokens',
    tbValidator('param', Type.Object({ apiID: Type.String(), keyName: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/oauth/clients/apis/:appID',
    tbValidator('param', Type.Object({ appID: Type.String() })),
    tbValidator('query', Type.Object({ orgID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tyk/oauth/clients/create', tbValidator('json', NewClientRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/tyk/oauth/refresh/:keyName',
    tbValidator('param', Type.Object({ keyName: Type.String() })),
    tbValidator('query', Type.Object({ api_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/oauth/revoke',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.String({
          description: 'id of oauth client',
          examples: ['2a06b398c17f46908de3dffcb71ef87df'],
        }),
        org_id: Type.Optional(Type.String({ examples: ['6492f66e6ebbc56c6a6bf022'] })),
        token: Type.String({
          description: 'token to be revoked',
          examples: [
            'eyJvcmciOiI1ZTIwOTFjNGQ0YWVmY2U2MGMwNGZiOTIiLCJpZCI6IjIyODQ1NmFjNmJlMjRiMzI5MTIyOTdlODQ5NTc4NjJhIiwiaCI6Im11cm11cjY0In0=',
          ],
        }),
        token_type_hint: Type.Optional(
          Type.String({
            description:
              'type of token to be revoked, if sent then the accepted values are access_token and refresh_token. String value and optional, of not provided then it will attempt to remove access and refresh tokens that matches',
            examples: ['access_token'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/oauth/revoke_all',
    tbValidator(
      'form',
      Type.Object({
        client_id: Type.String({
          description: 'id of oauth client',
          examples: ['2a06b398c17f46908de3dffcb71ef87df'],
        }),
        client_secret: Type.String({
          description: 'OAuth client secret to ensure that its a valid operation',
          examples: ['MmQwNTI5NGQtYjU0YS00NjMyLWIwZjktNTZjY2M1ZjhjYWY0'],
        }),
        org_id: Type.Optional(Type.String({ examples: ['6492f66e6ebbc56c6a6bf022'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/oauth/tokens',
    tbValidator('query', Type.Object({ scope: Type.Literal('lapsed') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/org/keys',
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/org/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator('query', Type.Object({ orgID: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/org/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator('query', Type.Object({ reset_quota: Type.Optional(Type.Literal('1')) })),
    tbValidator('json', SessionStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tyk/org/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    tbValidator('query', Type.Object({ reset_quota: Type.Optional(Type.Literal('1')) })),
    tbValidator('json', SessionStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/org/keys/:keyID',
    tbValidator('param', Type.Object({ keyID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tyk/policies', (c) => { throw new Error('Not implemented') })
  .post('/tyk/policies', tbValidator('json', PolicySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tyk/policies/:polID',
    tbValidator('param', Type.Object({ polID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tyk/policies/:polID',
    tbValidator('param', Type.Object({ polID: Type.String() })),
    tbValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tyk/policies/:polID',
    tbValidator('param', Type.Object({ polID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tyk/reload',
    tbValidator(
      'query',
      Type.Object({
        block: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tyk/reload/group', (c) => { throw new Error('Not implemented') })
  .get(
    '/tyk/schema',
    tbValidator('query', Type.Object({ oasVersion: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
