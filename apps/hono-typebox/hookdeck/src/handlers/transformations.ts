import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const transformationsHandler = new Hono()
  .get(
    '/transformations',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(
          Type.Union(
            [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
            { description: 'Filter by transformation IDs' },
          ),
        ),
        name: Type.Optional(
          Type.Union(
            [
              Type.Union([Type.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155 }), Type.Null()]),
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
            { description: 'Filter by transformation name' },
          ),
        ),
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('created_at'),
              Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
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
    '/transformations',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            pattern: '^[A-z0-9-_]+$',
            maxLength: 155,
            description: 'A unique, human-friendly name for the transformation',
          }),
          code: Type.String({ description: 'JavaScript code to be executed as string' }),
          env: Type.Optional(
            Type.Object(
              {},
              {
                additionalProperties: Type.String(),
                description: 'Key-value environment variables to be passed to the transformation',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transformations',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            pattern: '^[A-z0-9-_]+$',
            maxLength: 155,
            description: 'A unique, human-friendly name for the transformation',
          }),
          code: Type.String({ description: 'JavaScript code to be executed as string' }),
          env: Type.Optional(
            Type.Object(
              {},
              {
                additionalProperties: Type.String(),
                description: 'Key-value environment variables to be passed to the transformation',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              pattern: '^[A-z0-9-_]+$',
              maxLength: 155,
              description: 'A unique, human-friendly name for the transformation',
            }),
          ),
          code: Type.Optional(Type.String({ description: 'JavaScript code to be executed' })),
          env: Type.Optional(
            Type.Object(
              {},
              {
                additionalProperties: Type.String(),
                description: 'Key-value environment variables to be passed to the transformation',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transformations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/transformations/run',
    tbValidator(
      'json',
      Type.Object(
        {
          env: Type.Optional(
            Type.Object(
              {},
              {
                additionalProperties: Type.String(),
                description: 'Key-value environment variables to be passed to the transformation',
              },
            ),
          ),
          webhook_id: Type.Optional(
            Type.String({ description: 'ID of the connection to use for the execution `context`' }),
          ),
          code: Type.Optional(Type.String({ description: 'JavaScript code to be executed' })),
          transformation_id: Type.Optional(Type.String({ description: 'Transformation ID' })),
          request: Type.Optional(
            Type.Object(
              {
                headers: Type.Object(
                  {},
                  { additionalProperties: Type.String(), description: 'Headers of the request' },
                ),
                body: Type.Optional(
                  Type.Union([Type.Object({}, { additionalProperties: false }), Type.String()], {
                    description: 'Body of the request',
                  }),
                ),
                path: Type.Optional(
                  Type.Union([Type.String({ description: 'Path of the request' }), Type.Null()]),
                ),
                query: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'String representation of the query params of the request',
                    }),
                    Type.Null(),
                  ]),
                ),
                parsed_query: Type.Optional(
                  Type.Object(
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
          event_id: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transformations/:id/executions',
    tbValidator('param', Type.Object({ id: Type.String({ description: 'Transformation ID' }) })),
    tbValidator(
      'query',
      Type.Object({
        log_level: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Union([
                  Type.Literal('debug'),
                  Type.Literal('info'),
                  Type.Literal('warn'),
                  Type.Literal('error'),
                  Type.Literal('fatal'),
                ]),
                Type.Null(),
              ]),
              Type.Array(
                Type.Union([
                  Type.Union([
                    Type.Literal('debug'),
                    Type.Literal('info'),
                    Type.Literal('warn'),
                    Type.Literal('error'),
                    Type.Literal('fatal'),
                  ]),
                  Type.Null(),
                ]),
              ),
            ],
            { description: 'Log level of the execution' },
          ),
        ),
        webhook_id: Type.Optional(
          Type.Union(
            [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
            { description: 'ID of the connection the execution was run for' },
          ),
        ),
        issue_id: Type.Optional(
          Type.Union(
            [Type.String({ maxLength: 255 }), Type.Array(Type.String({ maxLength: 255 }))],
            { description: 'ID of the associated issue' },
          ),
        ),
        created_at: Type.Optional(
          Type.Union(
            [
              Type.String({ format: 'date-time' }),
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
            { description: "ISO date of the transformation's execution" },
          ),
        ),
        order_by: Type.Optional(
          Type.Union(
            [
              Type.Literal('created_at'),
              Type.Array(Type.Literal('created_at'), { minItems: 2, maxItems: 2 }),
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
  .get(
    '/transformations/:id/executions/:execution_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ description: 'Transformation ID' }),
        execution_id: Type.String({ description: 'Execution ID' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
