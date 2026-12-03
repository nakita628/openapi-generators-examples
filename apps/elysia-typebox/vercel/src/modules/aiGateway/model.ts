import { t, type UnwrapSchema } from 'elysia'
import {
  AiGatewayVirtualModelConfigSchema,
  AiGatewayVirtualModelConfigListSchema,
} from '../../components/schemas'

export const AiGatewayModel = {
  createAiGatewayByokCredentialQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createAiGatewayByokCredentialBody: t.Object({
    ownerId: t.Optional(
      t.String({
        description:
          'The owner ID for this credential. Ignored for customer tokens, which always create in their own team.',
      }),
    ),
    providerSlug: t.String({
      description: 'The provider slug this credential is for (e.g., "openai", "anthropic")',
    }),
    name: t.String({
      maxLength: 100,
      description: 'The developer-entered name for this credential',
    }),
    active: t.Optional(
      t.Boolean({ description: 'Whether the credential is active and can be used', default: true }),
    ),
    zeroDataRetention: t.Optional(
      t.Boolean({
        description:
          'Whether the customer attested this external credential has a zero data retention policy',
        default: false,
      }),
    ),
    userId: t.Optional(
      t.String({
        description:
          'The ID of the user performing this action, used for Activity-log attribution.',
      }),
    ),
    mappings: t.Optional(
      t.Array(
        t.Object({
          gatewayModelSlug: t.String({
            description: 'The AI Gateway model slug (e.g., "openai/gpt-5.4")',
          }),
          customModelId: t.String({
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
  }),
  createAiGatewayByokCredentialResponse201: t.Object({
    active: t.Union([t.Literal(false), t.Literal(true)]),
    createdAt: t.Number(),
    credentialId: t.String(),
    lastFourChars: t.String(),
    name: t.String(),
    ownerId: t.String(),
    providerSlug: t.String(),
    rotatedAt: t.Union([t.Number(), t.Null()]),
    updatedAt: t.Number(),
    zeroDataRetention: t.Union([t.Literal(false), t.Literal(true)]),
  }),
  listAiGatewayByokCredentialsQuery: t.Object({
    ownerId: t.Optional(
      t.String({
        description:
          'The owner ID to list credentials for. Ignored for customer tokens, which always list their own team.',
      }),
    ),
    providerSlug: t.Optional(
      t.String({ description: 'Optional provider slug to filter credentials by' }),
    ),
    includeDeleted: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Whether to include soft-deleted credentials',
        default: 'false',
      }),
    ),
    decrypt: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Not supported. Credential values are never returned.',
        default: 'false',
      }),
    ),
    includeModelMappings: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description: 'Whether to include model mappings for each credential in the response',
        default: 'false',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listAiGatewayByokCredentialsResponse200: t.Object({
    credentials: t.Array(
      t.Object({
        active: t.Union([t.Literal(false), t.Literal(true)]),
        createdAt: t.Number(),
        credential: t.Union([t.String(), t.Null()]),
        credentialId: t.String(),
        deleted: t.Union([t.Literal(false), t.Literal(true)]),
        lastFourChars: t.String(),
        modelMappings: t.Array(
          t.Object({ customModelId: t.String(), gatewayModelSlug: t.String() }),
        ),
        name: t.String(),
        ownerId: t.String(),
        providerSlug: t.String(),
        rotatedAt: t.Union([t.Number(), t.Null()]),
        updatedAt: t.Number(),
        zeroDataRetention: t.Union([t.Literal(false), t.Literal(true)]),
      }),
    ),
  }),
  getAiGatewayByokCredentialParams: t.Object({
    credentialId: t.String({ description: 'The unique ID of the credential' }),
  }),
  getAiGatewayByokCredentialQuery: t.Object({
    ownerId: t.Optional(t.String()),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getAiGatewayByokCredentialResponse200: t.Object({
    active: t.Union([t.Literal(false), t.Literal(true)]),
    createdAt: t.Number(),
    credentialId: t.String(),
    lastFourChars: t.String(),
    name: t.String(),
    ownerId: t.String(),
    providerSlug: t.String(),
    rotatedAt: t.Union([t.Number(), t.Null()]),
    updatedAt: t.Number(),
    zeroDataRetention: t.Union([t.Literal(false), t.Literal(true)]),
  }),
  deleteAiGatewayByokCredentialParams: t.Object({
    credentialId: t.String({ description: 'The unique ID of the credential to delete' }),
  }),
  deleteAiGatewayByokCredentialQuery: t.Object({
    ownerId: t.Optional(t.String()),
    userId: t.Optional(
      t.String({
        description:
          'The ID of the user performing this action, used for Activity-log attribution.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteAiGatewayByokCredentialResponse204: t.Unknown(),
  updateAiGatewayByokCredentialParams: t.Object({
    credentialId: t.String({ description: 'The unique ID of the credential to update' }),
  }),
  updateAiGatewayByokCredentialQuery: t.Object({
    ownerId: t.Optional(t.String()),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateAiGatewayByokCredentialBody: t.Object(
    {
      name: t.Optional(
        t.String({ maxLength: 100, description: 'The new name for the credential' }),
      ),
      active: t.Optional(t.Boolean({ description: 'Whether the credential should be active' })),
      zeroDataRetention: t.Optional(
        t.Boolean({
          description:
            'Whether the customer attested this external credential has a zero data retention policy',
        }),
      ),
      userId: t.Optional(
        t.String({
          description:
            'The ID of the user performing this action, used for Activity-log attribution.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  updateAiGatewayByokCredentialResponse200: t.Object({
    active: t.Union([t.Literal(false), t.Literal(true)]),
    createdAt: t.Number(),
    credentialId: t.String(),
    lastFourChars: t.String(),
    name: t.String(),
    ownerId: t.String(),
    providerSlug: t.String(),
    rotatedAt: t.Union([t.Number(), t.Null()]),
    updatedAt: t.Number(),
    zeroDataRetention: t.Union([t.Literal(false), t.Literal(true)]),
  }),
  getAiGatewayVirtualModelConfigQuery: t.Object({
    ownerId: t.Optional(t.String()),
    virtualModelSlug: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getAiGatewayVirtualModelConfigResponse200: t.Union([
    AiGatewayVirtualModelConfigSchema,
    AiGatewayVirtualModelConfigListSchema,
  ]),
  createAiGatewayVirtualModelConfigQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createAiGatewayVirtualModelConfigBody: t.Object(
    {
      virtualModelSlug: t.String({
        pattern: '^[a-zA-Z0-9_.-]+$',
        description:
          'The slug of the virtual model. Requests name it as `vmc/<slug>`. `list` is reserved.',
      }),
      displayName: t.Optional(t.String({ description: 'The name shown in the UI.' })),
      description: t.Optional(t.String()),
      status: t.Optional(
        t.String({
          description:
            'The lifecycle status: `draft`, `active`, or `archived`. Any value other than `active` stops it serving requests. Defaults to `active`.',
        }),
      ),
      modelSlug: t.Optional(
        t.String({
          description:
            "The model that the virtual model resolves to: a catalog model such as `openai/gpt-4o-mini`, or one of your team's private models as `private/<slug>`. Required on create.",
        }),
      ),
      models: t.Optional(
        t.Array(
          t.Union([
            t.String({
              description:
                "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
            }),
            t.Object(
              {
                model: t.String({
                  description:
                    "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                }),
                when: t.Object(
                  {
                    question: t.Optional(
                      t.String({
                        maxLength: 256,
                        description:
                          'The question to check, with `confidenceBelow` or `probabilityBetween`. Without it, the condition checks every question of the applicable type.',
                      }),
                    ),
                    confidenceBelow: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    probabilityBetween: t.Optional(
                      t.Array(t.Number({ minimum: 0, maximum: 1 }), {
                        minItems: 2,
                        maxItems: 2,
                        description: 'A `[lower, upper]` pair.',
                      }),
                    ),
                    any: t.Optional(
                      t.Array(t.Object({}), {
                        minItems: 1,
                        maxItems: 20,
                        description: 'Nested conditions. Each one has the same shape as `when`.',
                      }),
                    ),
                    all: t.Optional(
                      t.Array(t.Object({}), {
                        minItems: 1,
                        maxItems: 20,
                        description: 'Nested conditions. Each one has the same shape as `when`.',
                      }),
                    ),
                    atLeast: t.Optional(
                      t.Object(
                        {
                          count: t.Integer({
                            minimum: 1,
                            maximum: 9007199254740991,
                            description: 'Must not be more than the number of conditions.',
                          }),
                          conditions: t.Array(t.Object({}), {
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
      providerOrder: t.Optional(
        t.Array(t.String(), { description: 'The providers to try, in order.' }),
      ),
      providerOnly: t.Optional(
        t.Array(t.String(), { maxItems: 256, description: 'Restrict routing to these providers.' }),
      ),
      observabilityTags: t.Optional(
        t.Array(t.String(), {
          description: 'Observability tags attached to requests through this virtual model.',
        }),
      ),
      providerOptions: t.Optional(
        t.Record(t.String(), t.Object({}), {
          description:
            "Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid.",
        }),
      ),
      byokCredentialIds: t.Optional(
        t.Array(t.String(), {
          maxItems: 256,
          description: 'The BYOK credentials that this virtual model can use.',
        }),
      ),
      inferenceRegion: t.Optional(
        t.Object(
          {
            scope: t.Optional(
              t.UnionEnum(['zone', 'global'], {
                description: 'The pin scope: `zone` (a geo zone) or `global`.',
                default: undefined,
              }),
            ),
            geoRegion: t.Optional(
              t.String({
                description:
                  'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
              }),
            ),
            providers: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Object(
                    {
                      scope: t.Optional(
                        t.UnionEnum(['zone', 'global'], {
                          description: 'The pin scope: `zone` (a geo zone) or `global`.',
                          default: undefined,
                        }),
                      ),
                      geoRegion: t.Optional(
                        t.String({
                          description:
                            'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                  t.Null(),
                ]),
                { description: 'Region overrides for each provider, keyed by provider slug.' },
              ),
            ),
          },
          { additionalProperties: false, description: 'The region that requests are pinned to.' },
        ),
      ),
      sort: t.Optional(
        t.UnionEnum(['@default', 'cost', 'ttft', 'tps', 'price', 'latency', 'throughput'], {
          description:
            'Rank eligible providers by an attribute. `@default` ignores the value from the inference request.',
          default: undefined,
        }),
      ),
      has: t.Optional(
        t.Array(
          t.UnionEnum(
            ['implicit-caching', 'reasoning', 'structured-output', 'tool-use', 'vision'],
            { default: undefined },
          ),
          { maxItems: 32, description: 'Limit providers to those with these features.' },
        ),
      ),
      caching: t.Optional(
        t.UnionEnum(['@default', 'auto'], {
          description:
            'Use caching if available. `@default` ignores the value from the inference request.',
          default: undefined,
        }),
      ),
      serviceTier: t.Optional(
        t.UnionEnum(['@default', 'flex', 'priority', 'fast'], {
          description:
            'The service tier for providers that support it. `@default` ignores the value from the inference request.',
          default: undefined,
        }),
      ),
      providerTimeouts: t.Optional(
        t.Union(
          [
            t.Literal('@default'),
            t.Object(
              {
                byok: t.Optional(
                  t.Record(t.String(), t.Integer({ minimum: 1000, maximum: 789000 }), {
                    description:
                      'The timeout for each provider that uses a BYOK credential, keyed by provider slug.',
                  }),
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
      zeroDataRetention: t.Optional(
        t.Boolean({ description: 'Only use providers with zero data retention.' }),
      ),
      hipaaCompliant: t.Optional(t.Boolean({ description: 'Only use HIPAA-compliant providers.' })),
      disallowPromptTraining: t.Optional(
        t.Boolean({ description: 'Only use providers that do not train on prompts.' }),
      ),
      speed: t.Optional(
        t.Literal('fast', { description: 'Only use the fastest providers, with short timeouts.' }),
      ),
      allowFallbackFromFast: t.Optional(
        t.Boolean({ description: 'Allow fallback from fast to standard providers on failure.' }),
      ),
    },
    { additionalProperties: false },
  ),
  deleteAiGatewayVirtualModelConfigQuery: t.Object({
    ownerId: t.Optional(t.String()),
    virtualModelSlug: t.String(),
    updatedBy: t.Optional(t.String()),
    actingIp: t.Optional(t.String()),
    actingUserAgent: t.Optional(t.String()),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteAiGatewayVirtualModelConfigResponse204: t.Unknown(),
  updateAiGatewayVirtualModelConfigQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateAiGatewayVirtualModelConfigBody: t.Object(
    {
      virtualModelSlug: t.String({ description: 'The slug of the virtual model to update.' }),
      displayName: t.Optional(t.String({ description: 'The name shown in the UI.' })),
      description: t.Optional(t.String()),
      status: t.Optional(
        t.String({
          description:
            'The lifecycle status: `draft`, `active`, or `archived`. Any value other than `active` stops it serving requests. Defaults to `active`.',
        }),
      ),
      modelSlug: t.Optional(
        t.String({
          description:
            "The model that the virtual model resolves to: a catalog model such as `openai/gpt-4o-mini`, or one of your team's private models as `private/<slug>`. Required on create.",
        }),
      ),
      models: t.Optional(
        t.Array(
          t.Union([
            t.String({
              description:
                "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
            }),
            t.Object(
              {
                model: t.String({
                  description:
                    "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                }),
                when: t.Object(
                  {
                    question: t.Optional(
                      t.String({
                        maxLength: 256,
                        description:
                          'The question to check, with `confidenceBelow` or `probabilityBetween`. Without it, the condition checks every question of the applicable type.',
                      }),
                    ),
                    confidenceBelow: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    probabilityBetween: t.Optional(
                      t.Array(t.Number({ minimum: 0, maximum: 1 }), {
                        minItems: 2,
                        maxItems: 2,
                        description: 'A `[lower, upper]` pair.',
                      }),
                    ),
                    any: t.Optional(
                      t.Array(t.Object({}), {
                        minItems: 1,
                        maxItems: 20,
                        description: 'Nested conditions. Each one has the same shape as `when`.',
                      }),
                    ),
                    all: t.Optional(
                      t.Array(t.Object({}), {
                        minItems: 1,
                        maxItems: 20,
                        description: 'Nested conditions. Each one has the same shape as `when`.',
                      }),
                    ),
                    atLeast: t.Optional(
                      t.Object(
                        {
                          count: t.Integer({
                            minimum: 1,
                            maximum: 9007199254740991,
                            description: 'Must not be more than the number of conditions.',
                          }),
                          conditions: t.Array(t.Object({}), {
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
      providerOrder: t.Optional(
        t.Array(t.String(), { description: 'The providers to try, in order.' }),
      ),
      providerOnly: t.Optional(
        t.Array(t.String(), { maxItems: 256, description: 'Restrict routing to these providers.' }),
      ),
      observabilityTags: t.Optional(
        t.Array(t.String(), {
          description: 'Observability tags attached to requests through this virtual model.',
        }),
      ),
      deleted: t.Optional(
        t.Literal(false, { description: 'Set to `false` to restore a deleted virtual model.' }),
      ),
      providerOptions: t.Optional(
        t.Union([
          t.Record(t.String(), t.Object({}), {
            description:
              "Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid. `null` removes the stored value.",
          }),
          t.Null(),
        ]),
      ),
      byokCredentialIds: t.Optional(
        t.Union([
          t.Array(t.String(), {
            maxItems: 256,
            description:
              'The BYOK credentials that this virtual model can use. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      inferenceRegion: t.Optional(
        t.Union([
          t.Object(
            {
              scope: t.Optional(
                t.UnionEnum(['zone', 'global'], {
                  description: 'The pin scope: `zone` (a geo zone) or `global`.',
                  default: undefined,
                }),
              ),
              geoRegion: t.Optional(
                t.String({
                  description:
                    'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                }),
              ),
              providers: t.Optional(
                t.Record(
                  t.String(),
                  t.Union([
                    t.Object(
                      {
                        scope: t.Optional(
                          t.UnionEnum(['zone', 'global'], {
                            description: 'The pin scope: `zone` (a geo zone) or `global`.',
                            default: undefined,
                          }),
                        ),
                        geoRegion: t.Optional(
                          t.String({
                            description:
                              'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Null(),
                  ]),
                  { description: 'Region overrides for each provider, keyed by provider slug.' },
                ),
              ),
            },
            {
              additionalProperties: false,
              description:
                'The region that requests are pinned to. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      sort: t.Optional(
        t.Union([
          t.Union(
            [
              t.Literal('@default'),
              t.Literal('cost'),
              t.Literal('ttft'),
              t.Literal('tps'),
              t.Literal('price'),
              t.Literal('latency'),
              t.Literal('throughput'),
              t.Null(),
            ],
            {
              description:
                'Rank eligible providers by an attribute. `@default` ignores the value from the inference request. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      has: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(
              ['implicit-caching', 'reasoning', 'structured-output', 'tool-use', 'vision'],
              { default: undefined },
            ),
            {
              maxItems: 32,
              description:
                'Limit providers to those with these features. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      caching: t.Optional(
        t.Union([
          t.Union([t.Literal('@default'), t.Literal('auto'), t.Null()], {
            description:
              'Use caching if available. `@default` ignores the value from the inference request. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      serviceTier: t.Optional(
        t.Union([
          t.Union(
            [
              t.Literal('@default'),
              t.Literal('flex'),
              t.Literal('priority'),
              t.Literal('fast'),
              t.Null(),
            ],
            {
              description:
                'The service tier for providers that support it. `@default` ignores the value from the inference request. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      providerTimeouts: t.Optional(
        t.Union(
          [
            t.Literal('@default'),
            t.Union([
              t.Object(
                {
                  byok: t.Optional(
                    t.Record(t.String(), t.Integer({ minimum: 1000, maximum: 789000 }), {
                      description:
                        'The timeout for each provider that uses a BYOK credential, keyed by provider slug.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              t.Null(),
            ]),
          ],
          {
            description:
              'Provider timeouts in milliseconds. `@default` ignores the value from the inference request. `null` removes the stored value.',
          },
        ),
      ),
      zeroDataRetention: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Only use providers with zero data retention. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      hipaaCompliant: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Only use HIPAA-compliant providers. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      disallowPromptTraining: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Only use providers that do not train on prompts. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      speed: t.Optional(
        t.Union([
          t.Union([t.Literal('fast'), t.Null()], {
            description:
              'Only use the fastest providers, with short timeouts. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      allowFallbackFromFast: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Allow fallback from fast to standard providers on failure. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  listAiGatewayVirtualModelConfigsQuery: t.Object({
    ownerId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    includeArchived: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  getAiGatewayVirtualModelConfigBySlugParams: t.Object({ vmcSlug: t.String() }),
  getAiGatewayVirtualModelConfigBySlugQuery: t.Object({
    ownerId: t.Optional(t.String()),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteAiGatewayVirtualModelConfigBySlugParams: t.Object({ vmcSlug: t.String() }),
  deleteAiGatewayVirtualModelConfigBySlugQuery: t.Object({
    ownerId: t.Optional(t.String()),
    updatedBy: t.Optional(t.String()),
    actingIp: t.Optional(t.String()),
    actingUserAgent: t.Optional(t.String()),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteAiGatewayVirtualModelConfigBySlugResponse204: t.Unknown(),
  updateAiGatewayVirtualModelConfigBySlugParams: t.Object({ vmcSlug: t.String() }),
  updateAiGatewayVirtualModelConfigBySlugQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateAiGatewayVirtualModelConfigBySlugBody: t.Object(
    {
      displayName: t.Optional(t.String({ description: 'The name shown in the UI.' })),
      description: t.Optional(t.String()),
      status: t.Optional(
        t.String({
          description:
            'The lifecycle status: `draft`, `active`, or `archived`. Any value other than `active` stops it serving requests. Defaults to `active`.',
        }),
      ),
      modelSlug: t.Optional(
        t.String({
          description:
            "The model that the virtual model resolves to: a catalog model such as `openai/gpt-4o-mini`, or one of your team's private models as `private/<slug>`. Required on create.",
        }),
      ),
      models: t.Optional(
        t.Array(
          t.Union([
            t.String({
              description:
                "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
            }),
            t.Object(
              {
                model: t.String({
                  description:
                    "A model ID: a catalog model such as `openai/gpt-4o`, or one of your team's private models as `private/<slug>`. A fallback can also name a virtual model as `vmc/<slug>`.",
                }),
                when: t.Object(
                  {
                    question: t.Optional(
                      t.String({
                        maxLength: 256,
                        description:
                          'The question to check, with `confidenceBelow` or `probabilityBetween`. Without it, the condition checks every question of the applicable type.',
                      }),
                    ),
                    confidenceBelow: t.Optional(t.Number({ minimum: 0, maximum: 1 })),
                    probabilityBetween: t.Optional(
                      t.Array(t.Number({ minimum: 0, maximum: 1 }), {
                        minItems: 2,
                        maxItems: 2,
                        description: 'A `[lower, upper]` pair.',
                      }),
                    ),
                    any: t.Optional(
                      t.Array(t.Object({}), {
                        minItems: 1,
                        maxItems: 20,
                        description: 'Nested conditions. Each one has the same shape as `when`.',
                      }),
                    ),
                    all: t.Optional(
                      t.Array(t.Object({}), {
                        minItems: 1,
                        maxItems: 20,
                        description: 'Nested conditions. Each one has the same shape as `when`.',
                      }),
                    ),
                    atLeast: t.Optional(
                      t.Object(
                        {
                          count: t.Integer({
                            minimum: 1,
                            maximum: 9007199254740991,
                            description: 'Must not be more than the number of conditions.',
                          }),
                          conditions: t.Array(t.Object({}), {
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
      providerOrder: t.Optional(
        t.Array(t.String(), { description: 'The providers to try, in order.' }),
      ),
      providerOnly: t.Optional(
        t.Array(t.String(), { maxItems: 256, description: 'Restrict routing to these providers.' }),
      ),
      observabilityTags: t.Optional(
        t.Array(t.String(), {
          description: 'Observability tags attached to requests through this virtual model.',
        }),
      ),
      deleted: t.Optional(
        t.Literal(false, { description: 'Set to `false` to restore a deleted virtual model.' }),
      ),
      providerOptions: t.Optional(
        t.Union([
          t.Record(t.String(), t.Object({}), {
            description:
              "Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid. `null` removes the stored value.",
          }),
          t.Null(),
        ]),
      ),
      byokCredentialIds: t.Optional(
        t.Union([
          t.Array(t.String(), {
            maxItems: 256,
            description:
              'The BYOK credentials that this virtual model can use. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      inferenceRegion: t.Optional(
        t.Union([
          t.Object(
            {
              scope: t.Optional(
                t.UnionEnum(['zone', 'global'], {
                  description: 'The pin scope: `zone` (a geo zone) or `global`.',
                  default: undefined,
                }),
              ),
              geoRegion: t.Optional(
                t.String({
                  description:
                    'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                }),
              ),
              providers: t.Optional(
                t.Record(
                  t.String(),
                  t.Union([
                    t.Object(
                      {
                        scope: t.Optional(
                          t.UnionEnum(['zone', 'global'], {
                            description: 'The pin scope: `zone` (a geo zone) or `global`.',
                            default: undefined,
                          }),
                        ),
                        geoRegion: t.Optional(
                          t.String({
                            description:
                              'The geo zone, for example `us` or `eu`. Required when `scope` is `zone`.',
                          }),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                    t.Null(),
                  ]),
                  { description: 'Region overrides for each provider, keyed by provider slug.' },
                ),
              ),
            },
            {
              additionalProperties: false,
              description:
                'The region that requests are pinned to. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      sort: t.Optional(
        t.Union([
          t.Union(
            [
              t.Literal('@default'),
              t.Literal('cost'),
              t.Literal('ttft'),
              t.Literal('tps'),
              t.Literal('price'),
              t.Literal('latency'),
              t.Literal('throughput'),
              t.Null(),
            ],
            {
              description:
                'Rank eligible providers by an attribute. `@default` ignores the value from the inference request. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      has: t.Optional(
        t.Union([
          t.Array(
            t.UnionEnum(
              ['implicit-caching', 'reasoning', 'structured-output', 'tool-use', 'vision'],
              { default: undefined },
            ),
            {
              maxItems: 32,
              description:
                'Limit providers to those with these features. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      caching: t.Optional(
        t.Union([
          t.Union([t.Literal('@default'), t.Literal('auto'), t.Null()], {
            description:
              'Use caching if available. `@default` ignores the value from the inference request. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      serviceTier: t.Optional(
        t.Union([
          t.Union(
            [
              t.Literal('@default'),
              t.Literal('flex'),
              t.Literal('priority'),
              t.Literal('fast'),
              t.Null(),
            ],
            {
              description:
                'The service tier for providers that support it. `@default` ignores the value from the inference request. `null` removes the stored value.',
            },
          ),
          t.Null(),
        ]),
      ),
      providerTimeouts: t.Optional(
        t.Union(
          [
            t.Literal('@default'),
            t.Union([
              t.Object(
                {
                  byok: t.Optional(
                    t.Record(t.String(), t.Integer({ minimum: 1000, maximum: 789000 }), {
                      description:
                        'The timeout for each provider that uses a BYOK credential, keyed by provider slug.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
              t.Null(),
            ]),
          ],
          {
            description:
              'Provider timeouts in milliseconds. `@default` ignores the value from the inference request. `null` removes the stored value.',
          },
        ),
      ),
      zeroDataRetention: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Only use providers with zero data retention. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      hipaaCompliant: t.Optional(
        t.Union([
          t.Boolean({
            description: 'Only use HIPAA-compliant providers. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      disallowPromptTraining: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Only use providers that do not train on prompts. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      speed: t.Optional(
        t.Union([
          t.Union([t.Literal('fast'), t.Null()], {
            description:
              'Only use the fastest providers, with short timeouts. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
      allowFallbackFromFast: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Allow fallback from fast to standard providers on failure. `null` removes the stored value.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  listAiGatewayRulesQuery: t.Object({
    includeDisabled: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum number of rules to return (capped at 200). Enables pagination.',
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Opaque cursor returned by a prior call as nextCursor.' }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createAiGatewayRuleQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  createAiGatewayRuleBody: t.Object(
    {
      type: t.UnionEnum(['rewrite', 'deny'], {
        description:
          '`rewrite` sends requests for the matched model to another model. `deny` rejects them.',
        default: undefined,
      }),
      match: t.Object(
        { model: t.String({ description: 'The model that the rule applies to.' }) },
        { additionalProperties: false },
      ),
      action: t.Optional(
        t.Object(
          {
            rewriteModel: t.Optional(
              t.String({
                description:
                  'The model that serves the request: a catalog model, or one of your virtual models as `vmc/<slug>`. It must exist and be active. Required when `type` is `rewrite`.',
              }),
            ),
            reason: t.Optional(
              t.String({ description: 'Why the model is denied. Used when `type` is `deny`.' }),
            ),
          },
          { additionalProperties: false, description: 'Required when `type` is `rewrite`.' },
        ),
      ),
      enabled: t.Optional(
        t.Boolean({ description: 'Whether the rule is enabled. Defaults to `true`.' }),
      ),
      description: t.Optional(t.String({ description: 'A free-text note about the rule.' })),
    },
    { additionalProperties: false },
  ),
  deleteAiGatewayRuleQuery: t.Object({
    ruleId: t.String(),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  deleteAiGatewayRuleResponse204: t.Unknown(),
  updateAiGatewayRuleQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  updateAiGatewayRuleBody: t.Object(
    {
      ruleId: t.String({
        description:
          'The ID of the rule to update. Send at least one of `enabled`, `description`, or `action` with it.',
      }),
      enabled: t.Optional(t.Boolean({ description: 'Whether the rule is enabled.' })),
      description: t.Optional(t.String({ description: 'A free-text note about the rule.' })),
      action: t.Optional(
        t.Object(
          {
            rewriteModel: t.Optional(
              t.String({
                description:
                  'The model that serves the request, for a rewrite rule: a catalog model, or one of your virtual models as `vmc/<slug>`. It must exist and be active.',
              }),
            ),
            reason: t.Optional(
              t.String({ description: 'Why the model is denied, for a deny rule.' }),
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
  listAiGatewayBudgetsQuery: t.Object({
    scopeType: t.Optional(
      t.UnionEnum(['team', 'project', 'user', 'app', 'api-key'], {
        description: 'Restrict the list to a single budget scope.',
        default: undefined,
      }),
    ),
    includeDefaultCovered: t.Optional(
      t.UnionEnum(['true', 'false'], {
        description:
          'Whether to include rows inherited from a budget default (`source: "default"`). Defaults to true.',
        default: undefined,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum number of budgets to return (capped at 200). Enables pagination.',
      }),
    ),
    cursor: t.Optional(
      t.String({ description: 'Opaque cursor returned by a prior call as nextCursor.' }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  upsertAiGatewayBudgetQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  upsertAiGatewayBudgetBody: t.Object(
    {
      scopeType: t.UnionEnum(['team', 'project', 'user', 'app'], { default: undefined }),
      projectId: t.Optional(t.String({ description: 'Required when scopeType is \\"project\\".' })),
      userId: t.Optional(t.String({ description: 'Required when scopeType is \\"user\\".' })),
      appId: t.Optional(
        t.String({
          description: 'Required when scopeType is \\"app\\". The id of a Vercel App (`cl_…`).',
        }),
      ),
      limitAmount: t.Optional(
        t.Number({
          minimum: 1,
          description: 'Budget limit in dollars. Provide this or `increaseBy`, not both.',
        }),
      ),
      increaseBy: t.Optional(
        t.Number({
          minimum: 1,
          description:
            "Dollars to add to the current budget, or to the scope's default when it has no budget of its own. Provide this or `limitAmount`, not both. Keeps the current refresh period and BYOK setting unless they are given.",
        }),
      ),
      refreshPeriod: t.Optional(
        t.UnionEnum(['daily', 'weekly', 'monthly', 'none'], {
          description:
            "Defaults to monthly with `limitAmount`; `increaseBy` keeps the current period. Ignored for a member's own change that lapses (`expiresAt`): it takes the user default's period.",
          default: undefined,
        }),
      ),
      includeByokInQuota: t.Optional(
        t.Boolean({ description: 'Whether BYOK usage counts toward this budget.' }),
      ),
      alertThresholds: t.Optional(t.Array(t.UnionEnum([50, 75, 100], { default: undefined }))),
      justification: t.Optional(
        t.String({
          description:
            'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  archiveAiGatewayBudgetQuery: t.Object({
    scopeType: t.UnionEnum(['team', 'project', 'user', 'app'], {
      description: 'The budget scope to archive.',
      default: undefined,
    }),
    projectId: t.Optional(t.String({ description: 'Required when scopeType is \\"project\\".' })),
    userId: t.Optional(t.String({ description: 'Required when scopeType is \\"user\\".' })),
    appId: t.Optional(
      t.String({
        description: 'Required when scopeType is \\"app\\". The id of a Vercel App (`cl_…`).',
      }),
    ),
    justification: t.Optional(
      t.String({
        description:
          'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  listAiGatewayBudgetDefaultsQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  upsertAiGatewayBudgetDefaultQuery: t.Object({
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
  upsertAiGatewayBudgetDefaultBody: t.Object(
    {
      scopeType: t.UnionEnum(['team', 'project', 'api-key', 'user', 'app'], { default: undefined }),
      limitAmount: t.Number({ minimum: 1, description: 'Default budget limit in dollars.' }),
      refreshPeriod: t.Optional(
        t.UnionEnum(['daily', 'weekly', 'monthly', 'none'], { default: undefined }),
      ),
      alertThresholds: t.Optional(t.Array(t.UnionEnum([50, 75, 100], { default: undefined }))),
      appliesTo: t.Optional(
        t.Array(t.UnionEnum(['team', 'user'], { default: undefined }), {
          minItems: 1,
          uniqueItems: true,
          description:
            'Key spend attributions the api-key default covers. Only valid when scopeType is api-key. Omit to keep the stored value; unset means both.',
        }),
      ),
      justification: t.Optional(
        t.String({
          description:
            'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  archiveAiGatewayBudgetDefaultQuery: t.Object({
    scopeType: t.UnionEnum(['team', 'project', 'api-key', 'user', 'app'], {
      description: 'The budget default scope to delete.',
      default: undefined,
    }),
    justification: t.Optional(
      t.String({
        description:
          'Why the budget is being changed, up to 500 characters. Recorded in the activity log and audit log drains, and sent in the ai-gateway.budget.updated webhook. Only recorded when scopeType is set.',
      }),
    ),
    teamId: t.Optional(t.String({ example: 'team_1a2b3c4d5e6f7g8h9i0j1k2l' })),
    slug: t.Optional(t.String({ example: 'my-team-url-slug' })),
  }),
} as const

export type AiGatewayModel = {
  [k in keyof typeof AiGatewayModel]: UnwrapSchema<(typeof AiGatewayModel)[k]>
}
