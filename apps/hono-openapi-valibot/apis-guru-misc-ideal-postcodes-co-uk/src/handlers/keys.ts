import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiKeyDetailsResponseSchema,
  ApiKeyParamSchema,
  ApiKeyResponseSchema,
  ApiKeyUsageResponseSchema,
  BadRequestResponseSchema,
  ConfigNewParamSchema,
  ConfigParamSchema,
  ConfigResponseSchema,
  ConfigUpdateParamSchema,
  ConfigsResponseSchema,
  ErrorResponseSchema,
  LicenseeEditableSchema,
  LicenseeParamSchema,
  LicenseeResponseSchema,
  LicenseesResponseSchema,
  NotFoundResponseSchema,
  TagsParamSchema,
  UnauthorizedResponseSchema,
  UserTokenParamSchema,
} from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys/:key',
    describeRoute({
      description:
        'Returns public information on key. Currently only returns whether the key is currently useable via the `available` property. Use this to discover if the key is useable before making further requests.\n\nYou may pass both API Keys (beginning `ak_`) and Sub-licensed Keys (beginning `sl_`).\n## Testing\n\nTo test your implementation of our API, you may use the following test keys.\n\n- **iddqd** Availability will return as `true`\n- **idkfa** Availability will return as `false`\n\n',
      operationId: 'KeyAvailability',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyResponseSchema) } },
          description: 'Success',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Invalid Key',
        },
      },
      summary: 'Availability',
      tags: ['Keys'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs',
    describeRoute({
      description: 'Lists configurations associated with a key',
      operationId: 'ListConfigs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigsResponseSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
          description: 'Unauthorized Request',
        },
      },
      summary: 'List',
      tags: ['Configs'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs',
    describeRoute({
      description: 'Create a config',
      operationId: 'CreateConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigResponseSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
          description: 'Unauthorized Request',
        },
      },
      summary: 'Create',
      tags: ['Configs'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    validator('json', ConfigNewParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs/:config',
    describeRoute({
      description: 'Retrieve config object by name',
      operationId: 'RetrieveConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigResponseSchema) } },
          description: 'Success',
          headers: {},
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
          description: 'Not Found',
        },
      },
      summary: 'Retrieve',
      tags: ['Configs'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs/:config',
    describeRoute({
      description: 'Updates configuration object',
      operationId: 'UpdateConfig',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConfigResponseSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
          description: 'Unauthorized Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
          description: 'Not Found',
        },
      },
      summary: 'Update',
      tags: ['Configs'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    validator('json', ConfigUpdateParamSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/configs/:config',
    describeRoute({
      description: 'Permanently deletes a configuration object.',
      operationId: 'DeleteConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.literal(2000),
                  message: v.literal('Success'),
                  result: v.object({
                    deleted: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                }),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(UnauthorizedResponseSchema) } },
          description: 'Unauthorized Request',
        },
        '404': {
          content: { 'application/json': { schema: resolver(NotFoundResponseSchema) } },
          description: 'Not Found',
        },
      },
      summary: 'Delete',
      tags: ['Configs'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema, config: ConfigParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/details',
    describeRoute({
      deprecated: false,
      description:
        'Returns private data on the key including remaining lookups, available datasets and usage limits.\n',
      operationId: 'KeyDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyDetailsResponseSchema) } },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Unauthorised',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'Resource not found',
        },
      },
      summary: 'Details',
      tags: ['Keys'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees',
    describeRoute({
      description: 'Returns a list of licensees for a key.',
      operationId: 'ListLicensees',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseesResponseSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'List',
      tags: ['Licensees'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    validator(
      'query',
      v.object({
        starting_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        user_token: v.optional(UserTokenParamSchema),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.description(
            'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
          ),
          v.metadata({ examples: [5], default: 10 }),
        ),
        query: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/licensees',
    describeRoute({
      description: 'Create a licensee for the specified API Key.',
      operationId: 'CreateLicensee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseeResponseSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create',
      tags: ['Licensees'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    validator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees/:licensee',
    describeRoute({
      description: 'Returns licensee information as identified by the licensee key.',
      operationId: 'RetrieveLicensee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseeResponseSchema) } },
          description: 'Success',
          headers: {},
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Retrieve',
      tags: ['Licensees'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:key/licensees/:licensee',
    describeRoute({
      description: 'Update Licensee',
      operationId: 'UpdateLicensee',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseeResponseSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Update',
      tags: ['Licensees'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    validator('json', LicenseeEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/licensees/:licensee',
    describeRoute({
      description:
        'Cancels a licensee key. This renders a licensee unusable. This action can be reversed if you get in contact with us.',
      operationId: 'DeleteLicensee',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  code: v.literal(2000),
                  message: v.literal('Success'),
                  result: v.object({
                    deleted: v.pipe(
                      v.pipe(v.number(), v.minValue(0)),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                }),
              ),
            },
          },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Cancel',
      tags: ['Licensees'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema })),
    validator('query', v.partial(v.object({ user_token: UserTokenParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/lookups',
    describeRoute({
      description:
        'Reports lookup information on a key for paid lookups.\n\nThis method requires a `user_token`, which can be found on your [accounts page](https://ideal-postcodes.co.uk/account).\n\nA maximum interval of 90 days can be provided for analysis. If no start or end date is provided, the last 21 days will be used as the default interval.\n\n## Download Usage History (CSV)\n\n`GET /keys/:key/lookups`\n\nReturns a CSV download of lookups performed and associated information.\n\nNote that the Content-Type returned will be CSV (text/csv). For a non 200 response, the `Content-Type` will revert to JSON with the error code and message embedded.\n\n## Data Redaction\n\nPersonally Identifiable Data (PII) caught in this your usage log (including IP, search term and URL data) will be redacted on a weekly basis.\n\nBy default, PII will be redacted if it is older than 21 days. This timeframe can be configured from your dashboard.\n\nYou may prevent PII collection altogether by setting the interval to `0` days.\n',
      operationId: 'KeyLogs',
      responses: {
        '200': {
          content: {
            'text/csv': {
              example:
                '2015-02-21T16:05:22.991Z,82.85.128.18,SW12AA,https://www.example.com/,Postcode Lookup,\n2015-02-21T16:05:38.298Z,82.85.128.18,10 Downing Street London,https://www.example.com/,Address Lookup,CRM\n2015-02-21T16:06:49.227Z,82.85.128.18,OX44PP,https://www.example.com/,Postcode Lookup,"Website,Live"\n2015-02-21T16:07:02.706Z,82.85.128.18,PL9 9HE,https://www.example.com/,Postcode Lookup,\n',
              schema: resolver(v.pipe(v.string(), v.description('Success'))),
            },
          },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Logs (CSV)',
      tags: ['Keys'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            ),
            v.metadata({ examples: [1418556452651] }),
          ),
          end: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            ),
            v.metadata({ examples: [1418556477882] }),
          ),
          licensee: LicenseeParamSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/usage',
    describeRoute({
      description:
        'Reports the number of lookups consumed on a key for a range of days.\n\nA maximum interval of 90 days can be provided for analysis. If no start or end date is provided, the last 21 days will be used as the default interval.\n',
      operationId: 'KeyUsage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApiKeyUsageResponseSchema) } },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Usage Stats',
      tags: ['Keys'],
    }),
    validator('param', v.object({ key: ApiKeyParamSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
            ),
            v.metadata({ examples: [1418556452651] }),
          ),
          end: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
            ),
            v.metadata({ examples: [1418556477882] }),
          ),
          tags: TagsParamSchema,
          licensee: LicenseeParamSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
