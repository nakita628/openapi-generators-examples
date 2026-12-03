import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  StatusResponseSchema,
  EnrollRequestSchema,
  EnrollResponseSchema,
  CheckinRequestSchema,
  CheckinResponseSchema,
  AckRequestSchema,
  AckResponseSchema,
  UploadBeginRequestSchema,
  UploadBeginResponseSchema,
  UploadCompleteRequestSchema,
  AuditUnenrollRequestSchema,
  BadRequestResponse,
  InternalServerErrorResponse,
  KeyNotEnabledResponse,
  ForbiddenResponse,
  AgentNotFoundResponse,
  DeadlineResponse,
  ConflictResponse,
  ThrottleResponse,
  PayloadTooLargeResponse,
  UnavailableResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/status',
    describeRoute({
      operationId: 'status',
      security: [{}, { apiKey: [] }],
      description:
        'Return the fleet-server status.\nThe status code will either be 200 if healthy, or 503 if not.\nService is considered healthy if it has access to Elasticsearch, but the policies index\ndoes not exist. This is equivalent to a deployment without any policy.\nAuthentication for this endpoint is optional, if not provided a shorter response body is returned.\n',
      responses: {
        '200': {
          description: 'Healthy fleet-server response.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
              examples: {
                unauthenticated: {
                  description: 'The short response for unauthenticated requests.',
                  value: { name: 'fleet-server', status: 'healthy' },
                },
                authenticated: {
                  description: 'The full response for an authenticated request.',
                  value: {
                    name: 'fleet-server',
                    status: 'healthy',
                    version: {
                      number: '8.6.0',
                      build_hash: 'fd6d862bcbebe841f930e8cdd2fa5107922e66e7',
                      build_time: '2022-12-01T01:02:03Z',
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '429': ThrottleResponse,
        '503': {
          description: 'Unhealthy fleet-server response.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'text/plain': {},
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatusResponseSchema)),
              examples: {
                unauthenticated: {
                  description: 'The short response for unauthenticated requests.',
                  value: { name: 'fleet-server', status: 'failed' },
                },
                authenticated: {
                  description: 'The full response for an authenticated request.',
                  value: {
                    name: 'fleet-server',
                    status: 'failed',
                    version: {
                      number: '8.6.0',
                      build_hash: 'fd6d862bcbebe841f930e8cdd2fa5107922e66e7',
                      build_time: '2022-12-01T01:02:03Z',
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/enroll',
    describeRoute({
      operationId: 'agentEnroll',
      security: [{ apiKey: [] }],
      description:
        'Enroll a new agent to fleet-server. The agent is enrolled in the policy encoded in the apiKey used.',
      responses: {
        '200': {
          description: 'Agent enrolled successfully.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EnrollResponseSchema)),
              examples: {
                success: {
                  description: 'Agent enrolled successfully.',
                  value: {
                    action: 'created',
                    item: {
                      id: 'agent-test-id',
                      active: true,
                      policy_id: 'agent-policy-id',
                      type: 'PERMANENT',
                      enrolled_at: '2022-12-01T01:02:03Z',
                      user_provided_metadata: {},
                      local_metadata: {
                        elastic: {
                          agent: { id: 'agent-test-id', version: '8.6.0', snapshot: false },
                        },
                        host: { hostname: 'test' },
                      },
                      access_api_key_id: 'api-key-id',
                      access_api_key: 'api-key-token',
                      status: 'online',
                      tags: ['us-west', 'test'],
                    },
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '408': DeadlineResponse,
        '413': PayloadTooLargeResponse,
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user-agent': Schema.String,
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EnrollRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/checkin',
    describeRoute({
      operationId: 'agentCheckin',
      description:
        "The agent checkin endpoint.\nClients will long-poll this endpoint.\nA client may inform fleet-server of it's long-poll timeout in the request body.\nThe fleet-server will return a response if there is a new action for the agent, or if the polling timeout is reached.\nThe fleet-server may also use some jitter to offset the polling timeout, if specified a random amount of the jitter value may be subtracted from the polling timeout.\nThe fleet-sever polling timeout is short-circuited in cases of heavy load where setting up the checkin (ensuring the API key is authed etc) takes longer then the timeout value.\nFleet-server sets the poll timeout to 5m by default (with a 10m write timeout), for these values we assume that elastic-agent's request timeout is set to 10m and the cloud-proxy's timeout is longer than 10m.\n",
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'Agent checkin successful. May include actions.',
          headers: {
            'Content-Encoding': {
              description:
                "Present when fleet-server has gzip-compressed the response body.\nCompression is applied when all three conditions are met: the serialised\nresponse exceeds the configured compression threshold, the server compression\nlevel is not NoCompression, and the request's Accept-Encoding header\nadvertises gzip support.\n",
              schema: { type: 'string', enum: ['gzip'] },
              examples: {
                gzip: { description: 'Response body is gzip-compressed.', value: 'gzip' },
              },
            },
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckinResponseSchema)),
              examples: {
                response: {
                  description: 'Agent successfully checked in.',
                  value: {
                    action: 'checkin',
                    ack_token: 'new-token',
                    actions: [
                      {
                        agent_id: 'test-agent',
                        created_at: '2022-12-01T01:02:03Z',
                        data: { log_level: 'debug' },
                        id: 'test-action',
                        type: 'SETTINGS',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '404': AgentNotFoundResponse,
        '408': DeadlineResponse,
        '413': PayloadTooLargeResponse,
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-encoding': Schema.optionalKey(Schema.String),
          'content-encoding': Schema.optionalKey(Schema.Literal('gzip')),
          'user-agent': Schema.String,
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CheckinRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/acks',
    describeRoute({
      operationId: 'agentAcks',
      description:
        'The endpoint that an agent uses to acknowledge (and inform fleet-server) of events that it has recieved/executed.\nA single action may have multiple different events associated with it.\nAlso an action may not have any acks associated with it.\n\nNote that using this endpoint for an `UPGRADE` action is deprecated behaviour.\n`UPGRADE` status should use the `upgrade_details` attribute of the checkin request body.\n',
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'Agent ack successfully received.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AckResponseSchema)),
              examples: {
                single: {
                  description: 'Successfull ack for a single action.',
                  value: { action: 'acks', errors: false, items: [{ status: 200, message: 'ok' }] },
                },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '404': AgentNotFoundResponse,
        '408': DeadlineResponse,
        '413': PayloadTooLargeResponse,
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/artifacts/:id/:sha2',
    describeRoute({
      operationId: 'artifact',
      description: 'The route to retrieve an artifact from Elasticsearch.',
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'The artifact retrieved from ES.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '404': AgentNotFoundResponse,
        '408': DeadlineResponse,
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, sha2: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads',
    describeRoute({
      operationId: 'uploadBegin',
      summary: 'Initiate a file upload process',
      description: '',
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'Information about the upload procedure',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UploadBeginResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '408': DeadlineResponse,
        '413': PayloadTooLargeResponse,
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UploadBeginRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/fleet/uploads/:id/:chunkNum',
    describeRoute({
      operationId: 'uploadChunk',
      summary: 'Upload a section of file data',
      description:
        'Upload portions of the intended file in a piecewise fashion. Chunks may be uploaded in any order, and may be uploaded in parallel. The body is the raw contents of the file at the given position matching the chunk number. The body must be the exact chunk size returned from the upload initiation response. All chunks must be this size except for the final one, which is naturally the file remainder.',
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'Successful chunk upload',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '408': DeadlineResponse,
        '413': PayloadTooLargeResponse,
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
          chunkNum: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-chunk-sha2': Schema.String.annotate({
            jsonSchemaExamples: [
              '0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1',
            ],
          }),
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/uploads/:id',
    describeRoute({
      operationId: 'uploadComplete',
      summary: 'Complete a file upload process',
      description: '',
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'success response',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '408': DeadlineResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UploadCompleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/fleet/file/:id',
    describeRoute({
      operationId: 'getFile',
      summary: 'retrieve stored file for integration',
      description:
        'Stream out file contents to an agent or integration, provided there is a matching and authorized file stored in elasticsearch.',
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'File Contents.',
          headers: {
            'X-File-Sha2': {
              description:
                'SHA256 digest of the file contents. Only sent when the uploaded file contains a file.hash.sha256 value.',
              schema: {
                type: 'string',
                examples: ['0c4a81b85a6b7ff00bde6c32e1e8be33b4b793b3b7b5cb03db93f77f7c9374d1'],
              },
            },
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
        },
        '206': {
          description: 'Partial File Contents',
          headers: {
            'Content-Range': {
              description: 'Byte range of returned file section',
              schema: { type: 'string', examples: ['500-4096/250000'] },
            },
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': {
          description: 'The requesting entity is not permitted to access the requested file',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                unauthorized: {
                  description: 'The file is not accessible',
                  value: {
                    statusCode: 403,
                    error: 'Forbidden',
                    message: 'Client is not authorized',
                  },
                },
              },
            },
          },
        },
        '404': {
          description: 'bad path, file not found',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
        },
        '416': {
          description: 'Range Not Satisfiable',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
        },
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            jsonSchemaExamples: ['ecb30383-6dd1-4b1d-bed0-2386b4e5df51'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['archive'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'elastic-api-version': Schema.optionalKey(Schema.String),
          'x-request-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/agents/upgrades/:major.:minor.:patch/pgp-public-key',
    describeRoute({
      operationId: 'getPGPKey',
      summary: "retrieve a PGP key from the fleet-server's local storage.",
      description:
        "Get a PGP key that can be used to verify agent upgrades. Key is stored on (fleet-server's) disk.",
      responses: {
        '200': {
          description: 'The PGP key bytes.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
        '400': BadRequestResponse,
        '429': ThrottleResponse,
        '500': {
          description: 'The server has an error retrieving or reading the local key.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
        },
        '501': {
          description: 'The server will not serve the request without a TLS connection.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          major: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          minor: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          patch: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'elastic-api-version': Schema.optionalKey(Schema.String),
          'x-request-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/fleet/agents/:id/audit/unenroll',
    describeRoute({
      operationId: 'auditUnenroll',
      summary: 'Annotate an agent with unenroll attributes.',
      description:
        'Annotate an agent with unenroll attributes so the UI will show it as uninstalled or orphaned instead of offline.\nAPI keys for an agent that is annotated will not be revoked by fleet-server.\nIf an agent checks in after the unenroll attributes are set, the attributes will be removed from the agent document.\n',
      security: [{ agentApiKey: [] }],
      responses: {
        '200': {
          description: 'Audit attributes set in agent document.',
          headers: {
            'Elastic-Api-Version': { $ref: '#/components/headers/apiVersion' },
            'X-Request-Id': { $ref: '#/components/headers/requestID' },
          },
        },
        '400': BadRequestResponse,
        '401': KeyNotEnabledResponse,
        '403': ForbiddenResponse,
        '409': ConflictResponse,
        '429': ThrottleResponse,
        '500': InternalServerErrorResponse,
        '503': UnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String),
          'elastic-api-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuditUnenrollRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
