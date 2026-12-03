import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IssueTypeSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerSchema,
  IssueTriggerPaginatedResultSchema,
  APIErrorResponseSchema,
  DeletedIssueTriggerResponseSchema,
} from '../components'

export const issueTriggersHandler = new Hono()
  .get(
    '/issue-triggers',
    describeRoute({
      operationId: 'getIssueTriggers',
      summary: 'Get issue triggers',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'List of issue triggers',
          content: { 'application/json': { schema: resolver(IssueTriggerPaginatedResultSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Filter by issue trigger name'),
          ),
          type: v.union([
            IssueTypeSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(IssueTypeSchema),
            ),
          ]),
          disabled_at: v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.partial(
                v.strictObject({
                  gt: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  gte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  le: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  lte: v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
            ]),
            v.description('Date when the issue trigger was disabled'),
          ),
          order_by: v.pipe(
            v.union([
              v.picklist(['created_at', 'type']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['created_at', 'type'])),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
          dir: v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
          next: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
          prev: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers',
    describeRoute({
      operationId: 'upsertIssueTrigger',
      summary: 'Create or update an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: { 'application/json': { schema: resolver(IssueTriggerSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.strictObject({
        type: IssueTypeSchema,
        configs: v.optional(
          v.pipe(
            v.union([
              IssueTriggerDeliveryConfigsSchema,
              IssueTriggerTransformationConfigsSchema,
              IssueTriggerBackpressureConfigsSchema,
            ]),
            v.description('Configuration object for the specific issue type selected'),
          ),
        ),
        channels: IssueTriggerChannelsSchema,
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Required unique name to use as reference when using the API'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-triggers',
    describeRoute({
      operationId: 'createIssueTrigger',
      summary: 'Create an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: { 'application/json': { schema: resolver(IssueTriggerSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator(
      'json',
      v.strictObject({
        type: IssueTypeSchema,
        configs: v.optional(
          v.pipe(
            v.union([
              IssueTriggerDeliveryConfigsSchema,
              IssueTriggerTransformationConfigsSchema,
              IssueTriggerBackpressureConfigsSchema,
            ]),
            v.description('Configuration object for the specific issue type selected'),
          ),
        ),
        channels: IssueTriggerChannelsSchema,
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Optional unique name to use as reference when using the API'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-triggers/:id',
    describeRoute({
      operationId: 'getIssueTrigger',
      summary: 'Get a single issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: { 'application/json': { schema: resolver(IssueTriggerSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id',
    describeRoute({
      operationId: 'updateIssueTrigger',
      summary: 'Update an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: { 'application/json': { schema: resolver(IssueTriggerSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) })),
    validator(
      'json',
      v.partial(
        v.strictObject({
          configs: v.pipe(
            v.union([
              IssueTriggerDeliveryConfigsSchema,
              IssueTriggerTransformationConfigsSchema,
              IssueTriggerBackpressureConfigsSchema,
            ]),
            v.description('Configuration object for the specific issue type selected'),
          ),
          channels: IssueTriggerChannelsSchema,
          disabled_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Date when the issue trigger was disabled'),
          ),
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Optional unique name to use as reference when using the API'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-triggers/:id',
    describeRoute({
      operationId: 'deleteIssueTrigger',
      summary: 'Delete an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: "An object with deleted issue trigger's id",
          content: { 'application/json': { schema: resolver(DeletedIssueTriggerResponseSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/disable',
    describeRoute({
      operationId: 'disableIssueTrigger',
      summary: 'Disable an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: { 'application/json': { schema: resolver(IssueTriggerSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/enable',
    describeRoute({
      operationId: 'enableIssueTrigger',
      summary: 'Enable an issue trigger',
      description: '',
      tags: ['Issue Triggers'],
      responses: {
        '200': {
          description: 'A single issue trigger',
          content: { 'application/json': { schema: resolver(IssueTriggerSchema) } },
        },
        '404': {
          description: 'Not Found',
          content: { 'application/json': { schema: resolver(APIErrorResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) })),
    (c) => { throw new Error('Not implemented') },
  )
