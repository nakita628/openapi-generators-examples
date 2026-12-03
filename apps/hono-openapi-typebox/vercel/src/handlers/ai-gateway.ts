import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AiGatewayVirtualModelConfigSchema,
  AiGatewayVirtualModelConfigListSchema,
  AiGatewayRuleSchema,
  AiGatewayRuleListSchema,
  AiGatewayBudgetSchema,
  AiGatewayBudgetListSchema,
  AiGatewayBudgetDefaultSchema,
  AiGatewayBudgetDefaultListSchema,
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

export const aiGatewayHandler = new Hono()
  .post(
    '/ai-gateway/byok-credentials',
    describeRoute({
      description: 'Create a new BYOK credential',
      operationId: 'createAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
      summary: 'Create a BYOK credential',
      tags: ['ai-gateway'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    createdAt: Type.Number(),
                    credentialId: Type.String(),
                    lastFourChars: Type.String(),
                    name: Type.String(),
                    ownerId: Type.String(),
                    providerSlug: Type.String(),
                    rotatedAt: Type.Union([Type.Number(), Type.Null()]),
                    updatedAt: Type.Number(),
                    zeroDataRetention: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(
            Type.String({
              description:
                'The owner ID for this credential. Ignored for customer tokens, which always create in their own team.',
            }),
          ),
          providerSlug: Type.String({
            description: 'The provider slug this credential is for (e.g., "openai", "anthropic")',
          }),
          name: Type.String({
            maxLength: 100,
            description: 'The developer-entered name for this credential',
          }),
          active: Type.Optional(
            Type.Boolean({
              description: 'Whether the credential is active and can be used',
              default: true,
            }),
          ),
          zeroDataRetention: Type.Optional(
            Type.Boolean({
              description:
                'Whether the customer attested this external credential has a zero data retention policy',
              default: false,
            }),
          ),
          userId: Type.Optional(
            Type.String({
              description:
                'The ID of the user performing this action, used for Activity-log attribution.',
            }),
          ),
          mappings: Type.Optional(
            Type.Array(
              Type.Object({
                gatewayModelSlug: Type.String({
                  description: 'The AI Gateway model slug (e.g., "openai/gpt-5.4")',
                }),
                customModelId: Type.String({
                  description: 'The customer\'s custom model ID (e.g., "my-finetuned-gpt-5")',
                }),
              }),
              {
                maxItems: 99,
                description:
                  'Model mappings to create atomically with the credential (e.g. Azure deployments). One DynamoDB transaction holds the credential plus all mappings, so at most 99 mappings fit.',
              },
            ),
          ),
          credential: Type.Unknown(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/byok-credentials/list',
    describeRoute({
      description: 'List BYOK credentials for an owner, optionally filtered by provider',
      operationId: 'listAiGatewayByokCredentials',
      security: [{ bearerToken: [] }],
      summary: 'List BYOK credentials',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    credentials: Type.Array(
                      Type.Object({
                        active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        createdAt: Type.Number(),
                        credential: Type.Union([Type.String(), Type.Null()]),
                        credentialId: Type.String(),
                        deleted: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        lastFourChars: Type.String(),
                        modelMappings: Type.Array(
                          Type.Object({
                            customModelId: Type.String(),
                            gatewayModelSlug: Type.String(),
                          }),
                        ),
                        name: Type.String(),
                        ownerId: Type.String(),
                        providerSlug: Type.String(),
                        rotatedAt: Type.Union([Type.Number(), Type.Null()]),
                        updatedAt: Type.Number(),
                        zeroDataRetention: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(
            Type.String({
              description:
                'The owner ID to list credentials for. Ignored for customer tokens, which always list their own team.',
            }),
          ),
          providerSlug: Type.Optional(
            Type.String({ description: 'Optional provider slug to filter credentials by' }),
          ),
          includeDeleted: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description: 'Whether to include soft-deleted credentials',
              default: 'false',
            }),
          ),
          decrypt: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description: 'Not supported. Credential values are never returned.',
              default: 'false',
            }),
          ),
          includeModelMappings: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description: 'Whether to include model mappings for each credential in the response',
              default: 'false',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/byok-credentials/:credentialId',
    describeRoute({
      description: 'Get a BYOK credential by ID. The credential value is never returned.',
      operationId: 'getAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
      summary: 'Get a BYOK credential',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    createdAt: Type.Number(),
                    credentialId: Type.String(),
                    lastFourChars: Type.String(),
                    name: Type.String(),
                    ownerId: Type.String(),
                    providerSlug: Type.String(),
                    rotatedAt: Type.Union([Type.Number(), Type.Null()]),
                    updatedAt: Type.Number(),
                    zeroDataRetention: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          credentialId: Type.String({ description: 'The unique ID of the credential' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai-gateway/byok-credentials/:credentialId',
    describeRoute({
      description: 'Delete a BYOK credential (soft delete) and its model mappings',
      operationId: 'deleteAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
      summary: 'Delete a BYOK credential',
      tags: ['ai-gateway'],
      responses: {
        '204': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          credentialId: Type.String({ description: 'The unique ID of the credential to delete' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          userId: Type.Optional(
            Type.String({
              description:
                'The ID of the user performing this action, used for Activity-log attribution.',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ai-gateway/byok-credentials/:credentialId',
    describeRoute({
      description:
        'Update a BYOK credential. Send `credential` to replace the key value in place, which keeps the credential ID, settings and model mappings.',
      operationId: 'updateAiGatewayByokCredential',
      security: [{ bearerToken: [] }],
      summary: 'Update a BYOK credential',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    active: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    createdAt: Type.Number(),
                    credentialId: Type.String(),
                    lastFourChars: Type.String(),
                    name: Type.String(),
                    ownerId: Type.String(),
                    providerSlug: Type.String(),
                    rotatedAt: Type.Union([Type.Number(), Type.Null()]),
                    updatedAt: Type.Number(),
                    zeroDataRetention: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          credentialId: Type.String({ description: 'The unique ID of the credential to update' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({ maxLength: 100, description: 'The new name for the credential' }),
            ),
            active: Type.Optional(
              Type.Boolean({ description: 'Whether the credential should be active' }),
            ),
            zeroDataRetention: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the customer attested this external credential has a zero data retention policy',
              }),
            ),
            userId: Type.Optional(
              Type.String({
                description:
                  'The ID of the user performing this action, used for Activity-log attribution.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/virtual-model-configs',
    describeRoute({
      description: 'Get a virtual model config',
      operationId: 'getAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
      summary: 'Get virtual model config',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    AiGatewayVirtualModelConfigSchema,
                    AiGatewayVirtualModelConfigListSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          virtualModelSlug: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai-gateway/virtual-model-configs',
    describeRoute({
      description: 'Create a virtual model config (VMC)',
      operationId: 'createAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
      summary: 'Create virtual model config',
      tags: ['ai-gateway'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiGatewayVirtualModelConfigSchema)),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            virtualModelSlug: Type.String({
              pattern: '^[a-zA-Z0-9_.-]+$',
              description:
                'The slug of the virtual model. Requests name it as `vmc/<slug>`. `list` is reserved.',
            }),
            displayName: Type.Optional(Type.String({ description: 'The name shown in the UI.' })),
            description: Type.Optional(Type.String()),
            status: Type.Optional(
              Type.String({
                description:
                  'The lifecycle status: `draft`, `active`, or `archived`. Any value other than `active` stops it serving requests. Defaults to `active`.',
              }),
            ),
            modelSlug: Type.Optional(
              Type.String({
                description:
                  "The model that the virtual model resolves to: a catalog model such as `openai/gpt-4o-mini`, or one of your team's private models as `private/<slug>`. Required on create.",
              }),
            ),
            models: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.String({
                    description:
                      "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                  }),
                  Type.Object(
                    {
                      model: Type.String({
                        description:
                          "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                      }),
                      when: Type.Object(
                        {
                          question: Type.Optional(
                            Type.String({
                              maxLength: 256,
                              description:
                                'The question to check, with `confidenceBelow` or `probabilityBetween`. Without it, the condition checks every question of the applicable type.',
                            }),
                          ),
                          confidenceBelow: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          probabilityBetween: Type.Optional(
                            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                              minItems: 2,
                              maxItems: 2,
                              description: 'A `[lower, upper]` pair.',
                            }),
                          ),
                          any: Type.Optional(
                            Type.Array(Type.Object({}), {
                              minItems: 1,
                              maxItems: 20,
                              description:
                                'Nested conditions. Each one has the same shape as `when`.',
                            }),
                          ),
                          all: Type.Optional(
                            Type.Array(Type.Object({}), {
                              minItems: 1,
                              maxItems: 20,
                              description:
                                'Nested conditions. Each one has the same shape as `when`.',
                            }),
                          ),
                          atLeast: Type.Optional(
                            Type.Object(
                              {
                                count: Type.Integer({
                                  minimum: 1,
                                  description: 'Must not be more than the number of conditions.',
                                }),
                                conditions: Type.Array(Type.Object({}), {
                                  minItems: 1,
                                  maxItems: 20,
                                  description:
                                    'Nested conditions. Each one has the same shape as `when`.',
                                }),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description:
                            'The fallback model is used when the answers of the primary model match this condition. Set exactly one of `confidenceBelow`, `probabilityBetween`, `any`, `all`, or `atLeast`. A condition tree can be 5 levels deep and can hold 100 conditions.',
                        },
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'A conditional fallback. Only an alias can have one.',
                    },
                  ),
                ]),
                {
                  description:
                    'The ordered fallback models, optionally led by one conditional `{ model, when }` entry.',
                },
              ),
            ),
            providerOrder: Type.Optional(
              Type.Array(Type.String(), { description: 'The providers to try, in order.' }),
            ),
            providerOnly: Type.Optional(
              Type.Array(Type.String(), {
                maxItems: 256,
                description: 'Restrict routing to these providers.',
              }),
            ),
            observabilityTags: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Observability tags attached to requests through this virtual model.',
              }),
            ),
            providerOptions: Type.Optional(
              Type.Record(Type.String(), Type.Any(), {
                description:
                  "Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid.",
              }),
            ),
            byokCredentialIds: Type.Optional(
              Type.Array(Type.String(), {
                maxItems: 256,
                description: 'The BYOK credentials that this virtual model can use.',
              }),
            ),
            inferenceRegion: Type.Optional(
              Type.Object(
                {
                  scope: Type.Optional(
                    Type.Union([Type.Literal('zone'), Type.Literal('global')], {
                      description: 'The pin scope: `zone` (a geo zone) or `global`.',
                    }),
                  ),
                  geoRegion: Type.Optional(
                    Type.String({
                      description:
                        'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                    }),
                  ),
                  providers: Type.Optional(
                    Type.Record(
                      Type.String(),
                      Type.Union([
                        Type.Object(
                          {
                            scope: Type.Optional(
                              Type.Union([Type.Literal('zone'), Type.Literal('global')], {
                                description: 'The pin scope: `zone` (a geo zone) or `global`.',
                              }),
                            ),
                            geoRegion: Type.Optional(
                              Type.String({
                                description:
                                  'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                              }),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                        Type.Null(),
                      ]),
                      {
                        description: 'Region overrides for each provider, keyed by provider slug.',
                      },
                    ),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'The region that requests are pinned to.',
                },
              ),
            ),
            sort: Type.Optional(
              Type.Union(
                [
                  Type.Literal('@default'),
                  Type.Literal('cost'),
                  Type.Literal('ttft'),
                  Type.Literal('tps'),
                  Type.Literal('price'),
                  Type.Literal('latency'),
                  Type.Literal('throughput'),
                ],
                {
                  description:
                    'Rank eligible providers by an attribute. `@default` ignores the value from the inference request.',
                },
              ),
            ),
            has: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('implicit-caching'),
                  Type.Literal('reasoning'),
                  Type.Literal('structured-output'),
                  Type.Literal('tool-use'),
                  Type.Literal('vision'),
                ]),
                { maxItems: 32, description: 'Limit providers to those with these features.' },
              ),
            ),
            caching: Type.Optional(
              Type.Union([Type.Literal('@default'), Type.Literal('auto')], {
                description:
                  'Use caching if available. `@default` ignores the value from the inference request.',
              }),
            ),
            serviceTier: Type.Optional(
              Type.Union(
                [
                  Type.Literal('@default'),
                  Type.Literal('flex'),
                  Type.Literal('priority'),
                  Type.Literal('fast'),
                ],
                {
                  description:
                    'The service tier for providers that support it. `@default` ignores the value from the inference request.',
                },
              ),
            ),
            providerTimeouts: Type.Optional(
              Type.Union(
                [
                  Type.Literal('@default'),
                  Type.Object(
                    {
                      byok: Type.Optional(
                        Type.Record(
                          Type.String(),
                          Type.Integer({ minimum: 1000, maximum: 789000 }),
                          {
                            description:
                              'The timeout for each provider that uses a BYOK credential, keyed by provider slug.',
                          },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ],
                {
                  description:
                    'Provider timeouts in milliseconds. `@default` ignores the value from the inference request.',
                },
              ),
            ),
            zeroDataRetention: Type.Optional(
              Type.Boolean({ description: 'Only use providers with zero data retention.' }),
            ),
            hipaaCompliant: Type.Optional(
              Type.Boolean({ description: 'Only use HIPAA-compliant providers.' }),
            ),
            disallowPromptTraining: Type.Optional(
              Type.Boolean({ description: 'Only use providers that do not train on prompts.' }),
            ),
            speed: Type.Optional(
              Type.Literal('fast', {
                description: 'Only use the fastest providers, with short timeouts.',
              }),
            ),
            allowFallbackFromFast: Type.Optional(
              Type.Boolean({
                description: 'Allow fallback from fast to standard providers on failure.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai-gateway/virtual-model-configs',
    describeRoute({
      description: 'Delete a virtual model config (soft delete)',
      operationId: 'deleteAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
      summary: 'Delete virtual model config',
      tags: ['ai-gateway'],
      responses: {
        '204': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          virtualModelSlug: Type.String(),
          updatedBy: Type.Optional(Type.String()),
          actingIp: Type.Optional(Type.String()),
          actingUserAgent: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ai-gateway/virtual-model-configs',
    describeRoute({
      description: 'Update a virtual model config',
      operationId: 'updateAiGatewayVirtualModelConfig',
      security: [{ bearerToken: [] }],
      summary: 'Update virtual model config',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiGatewayVirtualModelConfigSchema)),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            virtualModelSlug: Type.String({
              description: 'The slug of the virtual model to update.',
            }),
            displayName: Type.Optional(Type.String({ description: 'The name shown in the UI.' })),
            description: Type.Optional(Type.String()),
            status: Type.Optional(
              Type.String({
                description:
                  'The lifecycle status: `draft`, `active`, or `archived`. Any value other than `active` stops it serving requests. Defaults to `active`.',
              }),
            ),
            modelSlug: Type.Optional(
              Type.String({
                description:
                  "The model that the virtual model resolves to: a catalog model such as `openai/gpt-4o-mini`, or one of your team's private models as `private/<slug>`. Required on create.",
              }),
            ),
            models: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.String({
                    description:
                      "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                  }),
                  Type.Object(
                    {
                      model: Type.String({
                        description:
                          "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                      }),
                      when: Type.Object(
                        {
                          question: Type.Optional(
                            Type.String({
                              maxLength: 256,
                              description:
                                'The question to check, with `confidenceBelow` or `probabilityBetween`. Without it, the condition checks every question of the applicable type.',
                            }),
                          ),
                          confidenceBelow: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          probabilityBetween: Type.Optional(
                            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                              minItems: 2,
                              maxItems: 2,
                              description: 'A `[lower, upper]` pair.',
                            }),
                          ),
                          any: Type.Optional(
                            Type.Array(Type.Object({}), {
                              minItems: 1,
                              maxItems: 20,
                              description:
                                'Nested conditions. Each one has the same shape as `when`.',
                            }),
                          ),
                          all: Type.Optional(
                            Type.Array(Type.Object({}), {
                              minItems: 1,
                              maxItems: 20,
                              description:
                                'Nested conditions. Each one has the same shape as `when`.',
                            }),
                          ),
                          atLeast: Type.Optional(
                            Type.Object(
                              {
                                count: Type.Integer({
                                  minimum: 1,
                                  description: 'Must not be more than the number of conditions.',
                                }),
                                conditions: Type.Array(Type.Object({}), {
                                  minItems: 1,
                                  maxItems: 20,
                                  description:
                                    'Nested conditions. Each one has the same shape as `when`.',
                                }),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description:
                            'The fallback model is used when the answers of the primary model match this condition. Set exactly one of `confidenceBelow`, `probabilityBetween`, `any`, `all`, or `atLeast`. A condition tree can be 5 levels deep and can hold 100 conditions.',
                        },
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'A conditional fallback. Only an alias can have one.',
                    },
                  ),
                ]),
                {
                  description:
                    'The ordered fallback models, optionally led by one conditional `{ model, when }` entry.',
                },
              ),
            ),
            providerOrder: Type.Optional(
              Type.Array(Type.String(), { description: 'The providers to try, in order.' }),
            ),
            providerOnly: Type.Optional(
              Type.Array(Type.String(), {
                maxItems: 256,
                description: 'Restrict routing to these providers.',
              }),
            ),
            observabilityTags: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Observability tags attached to requests through this virtual model.',
              }),
            ),
            deleted: Type.Optional(
              Type.Literal(false, {
                description: 'Set to `false` to restore a deleted virtual model.',
              }),
            ),
            providerOptions: Type.Optional(
              Type.Union([
                Type.Record(Type.String(), Type.Any(), {
                  description:
                    "Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid. `null` removes the stored value.",
                }),
                Type.Null(),
              ]),
            ),
            byokCredentialIds: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  maxItems: 256,
                  description:
                    'The BYOK credentials that this virtual model can use. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            inferenceRegion: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    scope: Type.Optional(
                      Type.Union([Type.Literal('zone'), Type.Literal('global')], {
                        description: 'The pin scope: `zone` (a geo zone) or `global`.',
                      }),
                    ),
                    geoRegion: Type.Optional(
                      Type.String({
                        description:
                          'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                      }),
                    ),
                    providers: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object(
                            {
                              scope: Type.Optional(
                                Type.Union([Type.Literal('zone'), Type.Literal('global')], {
                                  description: 'The pin scope: `zone` (a geo zone) or `global`.',
                                }),
                              ),
                              geoRegion: Type.Optional(
                                Type.String({
                                  description:
                                    'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                        {
                          description:
                            'Region overrides for each provider, keyed by provider slug.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'The region that requests are pinned to. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            sort: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('@default'),
                    Type.Literal('cost'),
                    Type.Literal('ttft'),
                    Type.Literal('tps'),
                    Type.Literal('price'),
                    Type.Literal('latency'),
                    Type.Literal('throughput'),
                  ],
                  {
                    description:
                      'Rank eligible providers by an attribute. `@default` ignores the value from the inference request. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            has: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Union([
                    Type.Literal('implicit-caching'),
                    Type.Literal('reasoning'),
                    Type.Literal('structured-output'),
                    Type.Literal('tool-use'),
                    Type.Literal('vision'),
                  ]),
                  {
                    maxItems: 32,
                    description:
                      'Limit providers to those with these features. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            caching: Type.Optional(
              Type.Union([
                Type.Union([Type.Literal('@default'), Type.Literal('auto')], {
                  description:
                    'Use caching if available. `@default` ignores the value from the inference request. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            serviceTier: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('@default'),
                    Type.Literal('flex'),
                    Type.Literal('priority'),
                    Type.Literal('fast'),
                  ],
                  {
                    description:
                      'The service tier for providers that support it. `@default` ignores the value from the inference request. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            providerTimeouts: Type.Optional(
              Type.Union(
                [
                  Type.Literal('@default'),
                  Type.Union([
                    Type.Object(
                      {
                        byok: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.Integer({ minimum: 1000, maximum: 789000 }),
                            {
                              description:
                                'The timeout for each provider that uses a BYOK credential, keyed by provider slug.',
                            },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Null(),
                  ]),
                ],
                {
                  description:
                    'Provider timeouts in milliseconds. `@default` ignores the value from the inference request. `null` removes the stored value.',
                },
              ),
            ),
            zeroDataRetention: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Only use providers with zero data retention. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            hipaaCompliant: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Only use HIPAA-compliant providers. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            disallowPromptTraining: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Only use providers that do not train on prompts. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            speed: Type.Optional(
              Type.Union([
                Type.Literal('fast', {
                  description:
                    'Only use the fastest providers, with short timeouts. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            allowFallbackFromFast: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Allow fallback from fast to standard providers on failure. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/virtual-model-configs/list',
    describeRoute({
      description:
        'List virtual model configs. For a team, returns all of its VMCs, or with `limit` or `cursor` one page ordered by `virtualModelSlug`. Across teams, pages newest-first. `includeArchived=false` omits archived VMCs.',
      operationId: 'listAiGatewayVirtualModelConfigs',
      security: [{ bearerToken: [] }],
      summary: 'List virtual model configs',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiGatewayVirtualModelConfigListSchema)),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          includeArchived: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/virtual-model-configs/:vmcSlug',
    describeRoute({
      description: 'Get a virtual model config by path slug',
      operationId: 'getAiGatewayVirtualModelConfigBySlug',
      security: [{ bearerToken: [] }],
      summary: 'Get virtual model config',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiGatewayVirtualModelConfigSchema)),
            },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vmcSlug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai-gateway/virtual-model-configs/:vmcSlug',
    describeRoute({
      description: 'Delete a virtual model config by path slug (soft delete)',
      operationId: 'deleteAiGatewayVirtualModelConfigBySlug',
      security: [{ bearerToken: [] }],
      summary: 'Delete virtual model config',
      tags: ['ai-gateway'],
      responses: {
        '204': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vmcSlug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ownerId: Type.Optional(Type.String()),
          updatedBy: Type.Optional(Type.String()),
          actingIp: Type.Optional(Type.String()),
          actingUserAgent: Type.Optional(Type.String()),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ai-gateway/virtual-model-configs/:vmcSlug',
    describeRoute({
      description: 'Update a virtual model config by path slug',
      operationId: 'updateAiGatewayVirtualModelConfigBySlug',
      security: [{ bearerToken: [] }],
      summary: 'Update virtual model config',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiGatewayVirtualModelConfigSchema)),
            },
          },
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nOne of the provided values in the request query is invalid.',
        },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '429': { description: '' },
        '500': { description: '' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ vmcSlug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            displayName: Type.Optional(Type.String({ description: 'The name shown in the UI.' })),
            description: Type.Optional(Type.String()),
            status: Type.Optional(
              Type.String({
                description:
                  'The lifecycle status: `draft`, `active`, or `archived`. Any value other than `active` stops it serving requests. Defaults to `active`.',
              }),
            ),
            modelSlug: Type.Optional(
              Type.String({
                description:
                  "The model that the virtual model resolves to: a catalog model such as `openai/gpt-4o-mini`, or one of your team's private models as `private/<slug>`. Required on create.",
              }),
            ),
            models: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.String({
                    description:
                      "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                  }),
                  Type.Object(
                    {
                      model: Type.String({
                        description:
                          "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                      }),
                      when: Type.Object(
                        {
                          question: Type.Optional(
                            Type.String({
                              maxLength: 256,
                              description:
                                'The question to check, with `confidenceBelow` or `probabilityBetween`. Without it, the condition checks every question of the applicable type.',
                            }),
                          ),
                          confidenceBelow: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
                          probabilityBetween: Type.Optional(
                            Type.Array(Type.Number({ minimum: 0, maximum: 1 }), {
                              minItems: 2,
                              maxItems: 2,
                              description: 'A `[lower, upper]` pair.',
                            }),
                          ),
                          any: Type.Optional(
                            Type.Array(Type.Object({}), {
                              minItems: 1,
                              maxItems: 20,
                              description:
                                'Nested conditions. Each one has the same shape as `when`.',
                            }),
                          ),
                          all: Type.Optional(
                            Type.Array(Type.Object({}), {
                              minItems: 1,
                              maxItems: 20,
                              description:
                                'Nested conditions. Each one has the same shape as `when`.',
                            }),
                          ),
                          atLeast: Type.Optional(
                            Type.Object(
                              {
                                count: Type.Integer({
                                  minimum: 1,
                                  description: 'Must not be more than the number of conditions.',
                                }),
                                conditions: Type.Array(Type.Object({}), {
                                  minItems: 1,
                                  maxItems: 20,
                                  description:
                                    'Nested conditions. Each one has the same shape as `when`.',
                                }),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        {
                          additionalProperties: false,
                          description:
                            'The fallback model is used when the answers of the primary model match this condition. Set exactly one of `confidenceBelow`, `probabilityBetween`, `any`, `all`, or `atLeast`. A condition tree can be 5 levels deep and can hold 100 conditions.',
                        },
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'A conditional fallback. Only an alias can have one.',
                    },
                  ),
                ]),
                {
                  description:
                    'The ordered fallback models, optionally led by one conditional `{ model, when }` entry.',
                },
              ),
            ),
            providerOrder: Type.Optional(
              Type.Array(Type.String(), { description: 'The providers to try, in order.' }),
            ),
            providerOnly: Type.Optional(
              Type.Array(Type.String(), {
                maxItems: 256,
                description: 'Restrict routing to these providers.',
              }),
            ),
            observabilityTags: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Observability tags attached to requests through this virtual model.',
              }),
            ),
            deleted: Type.Optional(
              Type.Literal(false, {
                description: 'Set to `false` to restore a deleted virtual model.',
              }),
            ),
            providerOptions: Type.Optional(
              Type.Union([
                Type.Record(Type.String(), Type.Any(), {
                  description:
                    "Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid. `null` removes the stored value.",
                }),
                Type.Null(),
              ]),
            ),
            byokCredentialIds: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  maxItems: 256,
                  description:
                    'The BYOK credentials that this virtual model can use. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            inferenceRegion: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    scope: Type.Optional(
                      Type.Union([Type.Literal('zone'), Type.Literal('global')], {
                        description: 'The pin scope: `zone` (a geo zone) or `global`.',
                      }),
                    ),
                    geoRegion: Type.Optional(
                      Type.String({
                        description:
                          'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                      }),
                    ),
                    providers: Type.Optional(
                      Type.Record(
                        Type.String(),
                        Type.Union([
                          Type.Object(
                            {
                              scope: Type.Optional(
                                Type.Union([Type.Literal('zone'), Type.Literal('global')], {
                                  description: 'The pin scope: `zone` (a geo zone) or `global`.',
                                }),
                              ),
                              geoRegion: Type.Optional(
                                Type.String({
                                  description:
                                    'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                                }),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                        {
                          description:
                            'Region overrides for each provider, keyed by provider slug.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'The region that requests are pinned to. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            sort: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('@default'),
                    Type.Literal('cost'),
                    Type.Literal('ttft'),
                    Type.Literal('tps'),
                    Type.Literal('price'),
                    Type.Literal('latency'),
                    Type.Literal('throughput'),
                  ],
                  {
                    description:
                      'Rank eligible providers by an attribute. `@default` ignores the value from the inference request. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            has: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Union([
                    Type.Literal('implicit-caching'),
                    Type.Literal('reasoning'),
                    Type.Literal('structured-output'),
                    Type.Literal('tool-use'),
                    Type.Literal('vision'),
                  ]),
                  {
                    maxItems: 32,
                    description:
                      'Limit providers to those with these features. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            caching: Type.Optional(
              Type.Union([
                Type.Union([Type.Literal('@default'), Type.Literal('auto')], {
                  description:
                    'Use caching if available. `@default` ignores the value from the inference request. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            serviceTier: Type.Optional(
              Type.Union([
                Type.Union(
                  [
                    Type.Literal('@default'),
                    Type.Literal('flex'),
                    Type.Literal('priority'),
                    Type.Literal('fast'),
                  ],
                  {
                    description:
                      'The service tier for providers that support it. `@default` ignores the value from the inference request. `null` removes the stored value.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            providerTimeouts: Type.Optional(
              Type.Union(
                [
                  Type.Literal('@default'),
                  Type.Union([
                    Type.Object(
                      {
                        byok: Type.Optional(
                          Type.Record(
                            Type.String(),
                            Type.Integer({ minimum: 1000, maximum: 789000 }),
                            {
                              description:
                                'The timeout for each provider that uses a BYOK credential, keyed by provider slug.',
                            },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    Type.Null(),
                  ]),
                ],
                {
                  description:
                    'Provider timeouts in milliseconds. `@default` ignores the value from the inference request. `null` removes the stored value.',
                },
              ),
            ),
            zeroDataRetention: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Only use providers with zero data retention. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            hipaaCompliant: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Only use HIPAA-compliant providers. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            disallowPromptTraining: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Only use providers that do not train on prompts. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            speed: Type.Optional(
              Type.Union([
                Type.Literal('fast', {
                  description:
                    'Only use the fastest providers, with short timeouts. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
            allowFallbackFromFast: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Allow fallback from fast to standard providers on failure. `null` removes the stored value.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/rules',
    describeRoute({
      description:
        "List the authenticated team's routing rules, oldest first. Without `limit` or `cursor`, returns every rule. With either, returns one page and a `nextCursor` for the next page (null on the last page). Paging reads and sorts the team's rules server-side, which is fine at current rule counts.",
      operationId: 'listAiGatewayRules',
      security: [{ bearerToken: [] }],
      summary: 'List rules',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiGatewayRuleListSchema)) },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeDisabled: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Opaque cursor returned by a prior call as nextCursor.' }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai-gateway/rules',
    describeRoute({
      description: 'Create a routing rule',
      operationId: 'createAiGatewayRule',
      security: [{ bearerToken: [] }],
      summary: 'Create rule',
      tags: ['ai-gateway'],
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiGatewayRuleSchema)) },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '409': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            type: Type.Union([Type.Literal('rewrite'), Type.Literal('deny')], {
              description:
                '`rewrite` sends requests for the matched model to another model. `deny` rejects them.',
            }),
            match: Type.Object(
              { model: Type.String({ description: 'The model that the rule applies to.' }) },
              { additionalProperties: false },
            ),
            action: Type.Optional(
              Type.Object(
                {
                  rewriteModel: Type.Optional(
                    Type.String({
                      description:
                        'The model that serves the request: a catalog model, or one of your virtual models as `vmc/<slug>`. It must exist and be active. Required when `type` is `rewrite`.',
                    }),
                  ),
                  reason: Type.Optional(
                    Type.String({
                      description: 'Why the model is denied. Used when `type` is `deny`.',
                    }),
                  ),
                },
                { additionalProperties: false, description: 'Required when `type` is `rewrite`.' },
              ),
            ),
            enabled: Type.Optional(
              Type.Boolean({ description: 'Whether the rule is enabled. Defaults to `true`.' }),
            ),
            description: Type.Optional(
              Type.String({ description: 'A free-text note about the rule.' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai-gateway/rules',
    describeRoute({
      description: 'Delete a routing rule (soft delete)',
      operationId: 'deleteAiGatewayRule',
      security: [{ bearerToken: [] }],
      summary: 'Delete rule',
      tags: ['ai-gateway'],
      responses: {
        '204': { description: '', content: { 'application/json': { schema: { nullable: true } } } },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ruleId: Type.String(),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/ai-gateway/rules',
    describeRoute({
      description: 'Update a routing rule (enabled, action, or description)',
      operationId: 'updateAiGatewayRule',
      security: [{ bearerToken: [] }],
      summary: 'Update rule',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiGatewayRuleSchema)) },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            ruleId: Type.String({
              description:
                'The ID of the rule to update. Send at least one of `enabled`, `description`, or `action` with it.',
            }),
            enabled: Type.Optional(Type.Boolean({ description: 'Whether the rule is enabled.' })),
            description: Type.Optional(
              Type.String({ description: 'A free-text note about the rule.' }),
            ),
            action: Type.Optional(
              Type.Object(
                {
                  rewriteModel: Type.Optional(
                    Type.String({
                      description:
                        'The model that serves the request, for a rewrite rule: a catalog model, or one of your virtual models as `vmc/<slug>`. It must exist and be active.',
                    }),
                  ),
                  reason: Type.Optional(
                    Type.String({ description: 'Why the model is denied, for a deny rule.' }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Replaces the stored action. For a rewrite rule it must contain `rewriteModel`.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/budgets/list',
    describeRoute({
      description:
        "List the team's AI Gateway budgets (team/project/user/app scopes, plus default-covered api-key spend) as a flat list, optionally filtered by scope. Without `limit` or `cursor`, returns every budget. With either, returns one page ordered by `quotaEntityId` plus `nextCursor` (null on the last page) and `defaultCoveredCounts`. Paging still reads the full merge server-side: the gateway meter list it joins has no cursor.",
      operationId: 'listAiGatewayBudgets',
      security: [{ bearerToken: [] }],
      summary: 'List AI Gateway budgets',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiGatewayBudgetListSchema)) },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scopeType: Type.Optional(
            Type.Union(
              [
                Type.Literal('team'),
                Type.Literal('project'),
                Type.Literal('user'),
                Type.Literal('app'),
                Type.Literal('api-key'),
              ],
              { description: 'Restrict the list to a single budget scope.' },
            ),
          ),
          includeDefaultCovered: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')], {
              description:
                'Whether to include rows inherited from a budget default (`source: "default"`). Defaults to true.',
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Type.String({ description: 'Opaque cursor returned by a prior call as nextCursor.' }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai-gateway/budgets',
    describeRoute({
      description:
        'Create or update a team-, project-, user-, or app-scope AI Gateway budget. Set a total with `limitAmount`, or raise the current budget with `increaseBy`.',
      operationId: 'upsertAiGatewayBudget',
      security: [{ bearerToken: [] }],
      summary: 'Upsert AI Gateway budget',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiGatewayBudgetSchema)) },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            scopeType: Type.Union([
              Type.Literal('team'),
              Type.Literal('project'),
              Type.Literal('user'),
              Type.Literal('app'),
            ]),
            projectId: Type.Optional(
              Type.String({ description: 'Required when scopeType is \\"project\\".' }),
            ),
            userId: Type.Optional(
              Type.String({ description: 'Required when scopeType is \\"user\\".' }),
            ),
            appId: Type.Optional(
              Type.String({
                description:
                  'Required when scopeType is \\"app\\". The id of a Vercel App (`cl_…`).',
              }),
            ),
            limitAmount: Type.Optional(
              Type.Number({
                minimum: 1,
                description: 'Budget limit in dollars. Provide this or `increaseBy`, not both.',
              }),
            ),
            increaseBy: Type.Optional(
              Type.Number({
                minimum: 1,
                description:
                  "Dollars to add to the current budget, or to the scope's default when it has no budget of its own. Provide this or `limitAmount`, not both. Keeps the current refresh period and BYOK setting unless they are given.",
              }),
            ),
            refreshPeriod: Type.Optional(
              Type.Union(
                [
                  Type.Literal('daily'),
                  Type.Literal('weekly'),
                  Type.Literal('monthly'),
                  Type.Literal('none'),
                ],
                {
                  description:
                    "Defaults to monthly with `limitAmount`; `increaseBy` keeps the current period. Ignored for a member's own change that lapses (`expiresAt`): it takes the user default's period.",
                },
              ),
            ),
            includeByokInQuota: Type.Optional(
              Type.Boolean({ description: 'Whether BYOK usage counts toward this budget.' }),
            ),
            alertThresholds: Type.Optional(
              Type.Array(Type.Union([Type.Literal(50), Type.Literal(75), Type.Literal(100)])),
            ),
            justification: Type.Optional(
              Type.String({
                description:
                  'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai-gateway/budgets',
    describeRoute({
      description: 'Archive a team-, project-, user-, or app-scope AI Gateway budget.',
      operationId: 'archiveAiGatewayBudget',
      security: [{ bearerToken: [] }],
      summary: 'Archive AI Gateway budget',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AiGatewayBudgetSchema)) },
          },
        },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scopeType: Type.Union(
            [
              Type.Literal('team'),
              Type.Literal('project'),
              Type.Literal('user'),
              Type.Literal('app'),
            ],
            { description: 'The budget scope to archive.' },
          ),
          projectId: Type.Optional(
            Type.String({ description: 'Required when scopeType is \\"project\\".' }),
          ),
          userId: Type.Optional(
            Type.String({ description: 'Required when scopeType is \\"user\\".' }),
          ),
          appId: Type.Optional(
            Type.String({
              description: 'Required when scopeType is \\"app\\". The id of a Vercel App (`cl_…`).',
            }),
          ),
          justification: Type.Optional(
            Type.String({
              description:
                'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai-gateway/budgets/defaults/list',
    describeRoute({
      description:
        "List the team's AI Gateway budget defaults as a flat per-scope list (one row per team/project/api-key/user/app scope with a default set). An empty list is a normal state for the dashboard.",
      operationId: 'listAiGatewayBudgetDefaults',
      security: [{ bearerToken: [] }],
      summary: 'List AI Gateway budget defaults',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiGatewayBudgetDefaultListSchema)),
            },
          },
        },
        '400': { description: '' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai-gateway/budgets/defaults',
    describeRoute({
      description:
        'Create or update an AI Gateway budget default for one scope. Team-level authority only (owners/admins).',
      operationId: 'upsertAiGatewayBudgetDefault',
      security: [{ bearerToken: [] }],
      summary: 'Upsert AI Gateway budget default',
      tags: ['ai-gateway'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AiGatewayBudgetDefaultSchema)),
            },
          },
        },
        '400': { description: 'One of the provided values in the request body is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            scopeType: Type.Union([
              Type.Literal('team'),
              Type.Literal('project'),
              Type.Literal('api-key'),
              Type.Literal('user'),
              Type.Literal('app'),
            ]),
            limitAmount: Type.Number({
              minimum: 1,
              description: 'Default budget limit in dollars.',
            }),
            refreshPeriod: Type.Optional(
              Type.Union([
                Type.Literal('daily'),
                Type.Literal('weekly'),
                Type.Literal('monthly'),
                Type.Literal('none'),
              ]),
            ),
            alertThresholds: Type.Optional(
              Type.Array(Type.Union([Type.Literal(50), Type.Literal(75), Type.Literal(100)])),
            ),
            appliesTo: Type.Optional(
              Type.Array(Type.Union([Type.Literal('team'), Type.Literal('user')]), {
                minItems: 1,
                uniqueItems: true,
                description:
                  'Key spend attributions the api-key default covers. Only valid when scopeType is api-key. Omit to keep the stored value; unset means both.',
              }),
            ),
            justification: Type.Optional(
              Type.String({
                description:
                  'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai-gateway/budgets/defaults',
    describeRoute({
      description:
        'Delete an AI Gateway budget default for one scope. Team-level authority only (owners/admins).',
      operationId: 'archiveAiGatewayBudgetDefault',
      security: [{ bearerToken: [] }],
      summary: 'Archive AI Gateway budget default',
      tags: ['ai-gateway'],
      responses: {
        '204': { description: '' },
        '400': { description: 'One of the provided values in the request query is invalid.' },
        '401': { description: 'The request is not authorized.' },
        '403': { description: 'You do not have permission to access this resource.' },
        '404': { description: '' },
        '410': { description: '' },
        '500': { description: '' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scopeType: Type.Union(
            [
              Type.Literal('team'),
              Type.Literal('project'),
              Type.Literal('api-key'),
              Type.Literal('user'),
              Type.Literal('app'),
            ],
            { description: 'The budget default scope to delete.' },
          ),
          justification: Type.Optional(
            Type.String({
              description:
                'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook. Only recorded when scopeType is set.',
            }),
          ),
          teamId: Type.Optional(Type.String({ examples: ['team_1a2b3c4d5e6f7g8h9i0j1k2l'] })),
          slug: Type.Optional(Type.String({ examples: ['my-team-url-slug'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
