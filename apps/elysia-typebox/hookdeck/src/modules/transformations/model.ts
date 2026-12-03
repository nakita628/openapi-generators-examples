import { t, type UnwrapSchema } from 'elysia'
import { OperatorsSchema } from '../../components/schemas'

export const TransformationsModel = {
  getTransformationsQuery: t.Object({
    id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'Filter by transformation IDs',
      }),
    ),
    name: t.Optional(
      t.Union(
        [
          t.Union([t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }), t.Null()]),
          OperatorsSchema,
        ],
        { description: 'Filter by transformation name' },
      ),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  upsertTransformationBody: t.Object(
    {
      name: t.String({
        pattern: '^[A-z0-9-_]+$',
        maxLength: 155,
        description: 'A unique, human-friendly name for the transformation',
      }),
      code: t.String({ description: 'JavaScript code to be executed as string' }),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Key-value environment variables to be passed to the transformation',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  createTransformationBody: t.Object(
    {
      name: t.String({
        pattern: '^[A-z0-9-_]+$',
        maxLength: 155,
        description: 'A unique, human-friendly name for the transformation',
      }),
      code: t.String({ description: 'JavaScript code to be executed as string' }),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Key-value environment variables to be passed to the transformation',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  getTransformationParams: t.Object({ id: t.String({ description: 'Transformation ID' }) }),
  updateTransformationParams: t.Object({ id: t.String({ description: 'Transformation ID' }) }),
  updateTransformationBody: t.Object(
    {
      name: t.Optional(
        t.String({
          pattern: '^[A-z0-9-_]+$',
          maxLength: 155,
          description: 'A unique, human-friendly name for the transformation',
        }),
      ),
      code: t.Optional(t.String({ description: 'JavaScript code to be executed' })),
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Key-value environment variables to be passed to the transformation',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  deleteTransformationParams: t.Object({ id: t.String({ description: 'Transformation ID' }) }),
  deleteTransformationResponse200: t.Object(
    { id: t.String({ description: 'ID of the Transformation' }) },
    { additionalProperties: false },
  ),
  testTransformationBody: t.Object(
    {
      env: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Key-value environment variables to be passed to the transformation',
        }),
      ),
      webhook_id: t.Optional(
        t.String({ description: 'ID of the connection to use for the execution `context`' }),
      ),
      code: t.Optional(t.String({ description: 'JavaScript code to be executed' })),
      transformation_id: t.Optional(t.String({ description: 'Transformation ID' })),
      request: t.Optional(
        t.Object(
          {
            headers: t.Record(t.String(), t.String(), { description: 'Headers of the request' }),
            body: t.Optional(
              t.Union([t.Object({}, { additionalProperties: false }), t.String()], {
                description: 'Body of the request',
              }),
            ),
            path: t.Optional(t.Union([t.String({ description: 'Path of the request' }), t.Null()])),
            query: t.Optional(
              t.Union([
                t.String({
                  description: 'String representation of the query params of the request',
                }),
                t.Null(),
              ]),
            ),
            parsed_query: t.Optional(
              t.Object(
                {},
                {
                  additionalProperties: false,
                  description: 'JSON representation of the query params',
                },
              ),
            ),
          },
          {
            additionalProperties: false,
            description: 'Request input to use for the transformation execution',
          },
        ),
      ),
      event_id: t.Optional(t.String()),
    },
    { additionalProperties: false },
  ),
  getTransformationExecutionsParams: t.Object({
    id: t.String({ description: 'Transformation ID' }),
  }),
  getTransformationExecutionsQuery: t.Object({
    log_level: t.Optional(
      t.Union(
        [
          t.Union([
            t.UnionEnum(['debug', 'info', 'warn', 'error', 'fatal'], { default: undefined }),
            t.Null(),
          ]),
          t.Array(
            t.Union([
              t.UnionEnum(['debug', 'info', 'warn', 'error', 'fatal'], { default: undefined }),
              t.Null(),
            ]),
          ),
        ],
        { description: 'Log level of the execution' },
      ),
    ),
    webhook_id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'ID of the connection the execution was run for',
      }),
    ),
    issue_id: t.Optional(
      t.Union([t.String({ maxLength: 255 }), t.Array(t.String({ maxLength: 255 }))], {
        description: 'ID of the associated issue',
      }),
    ),
    created_at: t.Optional(
      t.Union([t.Date(), OperatorsSchema], {
        description: "ISO date of the transformation's execution",
      }),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  getTransformationExecutionParams: t.Object({
    id: t.String({ description: 'Transformation ID' }),
    execution_id: t.String({ description: 'Execution ID' }),
  }),
} as const

export type TransformationsModel = {
  [k in keyof typeof TransformationsModel]: UnwrapSchema<(typeof TransformationsModel)[k]>
}
