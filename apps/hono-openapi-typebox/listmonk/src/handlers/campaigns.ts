import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CampaignSchema,
  CampaignContentRequestSchema,
  CampaignRequestSchema,
  CampaignUpdateSchema,
  CampaignStatsSchema,
  CampaignAnalyticsCountSchema,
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

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    describeRoute({
      description: 'handles retrieval of campaigns',
      operationId: 'getCampaigns',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'list of campaigns',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        results: Type.Optional(Type.Array(CampaignSchema)),
                        query: Type.Optional(Type.String()),
                        total: Type.Optional(Type.Integer()),
                        per_page: Type.Optional(Type.Integer()),
                        page: Type.Optional(Type.Integer()),
                      }),
                    ),
                  }),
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
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('scheduled'),
                Type.Literal('running'),
                Type.Literal('paused'),
                Type.Literal('cancelled'),
              ]),
            ),
          ),
          no_body: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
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
          per_page: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Literal('all', { description: 'Return all results without pagination' }),
            ]),
          ),
          tags: Type.Optional(Type.Array(Type.String())),
          order: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          order_by: Type.Optional(
            Type.Union([
              Type.Literal('name'),
              Type.Literal('status'),
              Type.Literal('created_at'),
              Type.Literal('updated_at'),
            ]),
          ),
          query: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns',
    describeRoute({
      description: 'handles campaign creation',
      operationId: 'createCampaign',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'new campaign object',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CampaignUpdateSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:id',
    describeRoute({
      description: 'handles retrieval of campaigns.',
      operationId: 'getCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'campaign object',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CampaignSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          no_body: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/campaigns/:id',
    describeRoute({
      description: 'handle updation of campaign',
      operationId: 'updateCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'updated campaign object',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CampaignUpdateSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/campaigns/:id',
    describeRoute({
      description: 'deletes specified campaign',
      operationId: 'deleteCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/running/stats',
    describeRoute({
      description: 'returns stats of a given set of campaign IDs.',
      operationId: 'getRunningCampaignStats',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'list of stats for given set of campaign ids',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(CampaignStatsSchema)) }),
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
          campaign_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/analytics/:type',
    describeRoute({
      description: 'retrieves view counts for a campaign.',
      operationId: 'getCampaignAnalytics',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'list of stats for given set of campaign ids',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(Type.Array(CampaignAnalyticsCountSchema)) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('links'),
            Type.Literal('views'),
            Type.Literal('clicks'),
            Type.Literal('bounces'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.String({ format: 'date' }),
          to: Type.String(),
          id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/campaigns/:id/preview',
    describeRoute({
      description: 'renders the HTML preview of a campaign body',
      operationId: 'previewCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'HTML Preview of requested campaign',
          content: {
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '<h3>Hi John!</h3>This is a   e-mail campaign. Your second name is Doe and you are from Bengaluru',
                    ],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/preview',
    describeRoute({
      description: 'renders the HTML preview of a campaign body',
      operationId: 'updatePreviewCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'HTML Preview of requested campaign',
          content: {
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '<h3>Hi John!</h3>This is a   e-mail campaign. Your second name is Doe and you are from Bengaluru',
                    ],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.Optional(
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
          content_type: Type.Optional(Type.String({ description: 'content type' })),
          body: Type.Optional(Type.String({ description: 'template body' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/text',
    describeRoute({
      description: 'renders the HTML preview of a campaign body',
      operationId: 'previewCampaignTextById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'text/html': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '<h3>Hi John!</h3><p>This is a test e-mail campaign. Your second name is Doe and you are from Bengaluru</p>',
                    ],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.Optional(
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
          content_type: Type.Optional(Type.String({ description: 'content type' })),
          body: Type.Optional(Type.String({ description: 'campaign body' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/campaigns/:id/status',
    describeRoute({
      description: 'handles campaign status modification',
      operationId: 'updateCampaignStatusById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(CampaignSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('scheduled'),
              Type.Literal('running'),
              Type.Literal('paused'),
              Type.Literal('cancelled'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/campaigns/:id/archive',
    describeRoute({
      description: 'handles campaign status modification',
      operationId: 'updateCampaignArchiveById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          archive: Type.Optional(Type.Boolean()),
          archive_template_id: Type.Optional(Type.Integer()),
          archive_meta: Type.Optional(Type.Object({})),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/content',
    describeRoute({
      description: 'handles campaign content (body) format conversions.',
      operationId: 'createCampaignContentById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignContentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/campaigns/:id/test',
    describeRoute({
      description: 'handles sending of campaign message to arbitrary subscribers for testing',
      operationId: 'testCampaignById',
      tags: ['Campaigns'],
      responses: {
        '200': {
          description: 'response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CampaignRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          template_id: Type.Optional(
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
