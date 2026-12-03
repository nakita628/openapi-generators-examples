import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cpu',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        resolutionSeconds: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '60',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 30,
              () => 'must be >= 30',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        resource: Type.Optional(Type.String({ examples: ['srv-xxxxx,dpg-xxxxx,red-xxxxx'] })),
        service: Type.Optional(Type.String({ examples: ['srv-xxxxx'] })),
        project: Type.Optional(Type.String({ examples: ['prj-xxxxx'] })),
        environment: Type.Optional(Type.String({ examples: ['evm-xxxxx'] })),
        instance: Type.Optional(Type.String({ examples: ['srv-xxxxx-yyyy'] })),
        aggregationMethod: Type.Optional(
          Type.Union([Type.Literal('AVG'), Type.Literal('MAX'), Type.Literal('MIN')]),
        ),
        region: Type.Optional(Type.String({ examples: ['oregon'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/cpu-limit',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/cpu-target',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/memory',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/memory-limit',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/memory-target',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/http-requests',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        aggregateBy: Type.Optional(Type.Union([Type.Literal('statusCode'), Type.Literal('host')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/http-latency',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        host: Type.Optional(Type.String({ examples: ['example.com'] })),
        path: Type.Optional(Type.String({ examples: ['/graphql'] })),
        quantile: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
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
    '/metrics/bandwidth',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        resource: Type.Optional(Type.String({ examples: ['srv-xxxxx'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/bandwidth-sources',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/disk-usage',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/disk-capacity',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/instance-count',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/active-connections',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        resource: Type.Optional(Type.String({ examples: ['dpg-xxxxx,red-xxxxx'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/replication-lag',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        resource: Type.Optional(Type.String({ examples: ['dpg-xxxxx'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/filters/application',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/filters/http',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        statusCode: Type.Optional(Type.String({ examples: ['200'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/filters/path',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/task-runs-queued',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        resource: Type.Optional(Type.String({ examples: ['tsk-xxxxx'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metrics/task-runs-completed',
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:15:30Z'] }),
        ),
        endTime: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2021-06-17T08:30:30Z'] }),
        ),
        state: Type.Optional(Type.Union([Type.Literal('succeeded'), Type.Literal('failed')])),
        aggregateBy: Type.Optional(Type.Literal('state')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
