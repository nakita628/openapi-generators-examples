import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const logsHandler = new Hono()
  .get(
    '/logs',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.String(),
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        direction: Type.Optional(
          Type.Union([Type.Literal('forward'), Type.Literal('backward')], { default: 'backward' }),
        ),
        resource: Type.Optional(Type.Array(Type.String())),
        project: Type.Optional(Type.String()),
        environment: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
        instance: Type.Optional(Type.Array(Type.String())),
        host: Type.Optional(Type.Array(Type.String())),
        statusCode: Type.Optional(Type.Array(Type.String())),
        method: Type.Optional(Type.Array(Type.String())),
        task: Type.Optional(Type.Array(Type.String())),
        taskRun: Type.Optional(Type.Array(Type.String())),
        sandbox: Type.Optional(Type.Array(Type.String())),
        build: Type.Optional(Type.Array(Type.String())),
        level: Type.Optional(Type.Array(Type.String())),
        type: Type.Optional(Type.Array(Type.String())),
        text: Type.Optional(Type.Array(Type.String())),
        path: Type.Optional(Type.Array(Type.String())),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/logs/subscribe',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.String(),
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/logs/values',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.String(),
        label: Type.Union([
          Type.Literal('instance'),
          Type.Literal('host'),
          Type.Literal('statusCode'),
          Type.Literal('method'),
          Type.Literal('level'),
          Type.Literal('type'),
        ]),
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/logs/streams/owner/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/streams/owner/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        endpoint: Type.Optional(Type.String({ description: 'The endpoint to stream logs to.' })),
        token: Type.Optional(
          Type.String({ description: 'The optional token to authenticate the log stream.' }),
        ),
        preview: Type.Union([Type.Literal('send'), Type.Literal('drop')], {
          description: 'Whether to send logs or drop them.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/streams/owner/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/streams/resource',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.Optional(Type.Array(Type.String())),
        logStreamId: Type.Optional(Type.Array(Type.String())),
        resourceId: Type.Optional(Type.Array(Type.String())),
        setting: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('send'), Type.Literal('drop')], {
              description: 'Whether to send logs or drop them.',
            }),
          ),
        ),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/logs/streams/resource/:resourceId',
    tbValidator('param', Type.Object({ resourceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/streams/resource/:resourceId',
    tbValidator('param', Type.Object({ resourceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        endpoint: Type.Optional(
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
        ),
        token: Type.Optional(
          Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
        ),
        setting: Paths1logs1streams1resourceGetParameters3SchemaItems,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/streams/resource/:resourceId',
    tbValidator('param', Type.Object({ resourceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
