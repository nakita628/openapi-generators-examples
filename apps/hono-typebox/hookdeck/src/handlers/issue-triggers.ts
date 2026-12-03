import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  IssueTypeSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
} from '../components'

export const issueTriggersHandler = new Hono()
  .get(
    '/issue-triggers',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(
          Type.String({ maxLength: 255, description: 'Filter by issue trigger name' }),
        ),
        type: Type.Optional(Type.Union([IssueTypeSchema, Type.Array(IssueTypeSchema)])),
        disabled_at: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
              Type.Object(
                {
                  gt: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  gte: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  le: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  lte: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  any: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                },
                { additionalProperties: false },
              ),
            ],
            { description: 'Date when the issue trigger was disabled' },
          ),
        ),
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('created_at'), Type.Literal('type')]),
              Type.Array(Type.Union([Type.Literal('created_at'), Type.Literal('type')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ],
            { description: 'Sort key(s)' },
          ),
        ),
        dir: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
              Type.Array(Type.Union([Type.Literal('asc'), Type.Literal('desc')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ],
            { description: 'Sort direction(s)' },
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 255,
              () => 'must be <= 255',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The ID to provide in the query to get the next set of results',
          }),
        ),
        prev: Type.Optional(
          Type.String({
            maxLength: 255,
            description: 'The ID to provide in the query to get the previous set of results',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers',
    tbValidator(
      'json',
      Type.Object(
        {
          type: IssueTypeSchema,
          configs: Type.Optional(
            Type.Union(
              [
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ],
              { description: 'Configuration object for the specific issue type selected' },
            ),
          ),
          channels: IssueTriggerChannelsSchema,
          name: Type.String({
            maxLength: 255,
            description: 'Required unique name to use as reference when using the API',
          }),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/issue-triggers',
    tbValidator(
      'json',
      Type.Object(
        {
          type: IssueTypeSchema,
          configs: Type.Optional(
            Type.Union(
              [
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ],
              { description: 'Configuration object for the specific issue type selected' },
            ),
          ),
          channels: IssueTriggerChannelsSchema,
          name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 255,
                description: 'Optional unique name to use as reference when using the API',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/issue-triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          configs: Type.Optional(
            Type.Union(
              [
                IssueTriggerDeliveryConfigsSchema,
                IssueTriggerTransformationConfigsSchema,
                IssueTriggerBackpressureConfigsSchema,
              ],
              { description: 'Configuration object for the specific issue type selected' },
            ),
          ),
          channels: Type.Optional(IssueTriggerChannelsSchema),
          disabled_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'Date when the issue trigger was disabled',
              }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 255,
                description: 'Optional unique name to use as reference when using the API',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issue-triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/disable',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issue-triggers/:id/enable',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Issue trigger ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
