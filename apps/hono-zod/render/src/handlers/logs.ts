import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        direction: z.enum(['forward', 'backward']).default('backward').exactOptional(),
        resource: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        project: z.string().exactOptional(),
        environment: z.string().exactOptional(),
        region: z.string().exactOptional(),
        instance: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        host: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statusCode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        method: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        task: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taskRun: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sandbox: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        build: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        level: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        text: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/subscribe',
    sValidator(
      'query',
      z.object({
        ownerId: z.string(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/values',
    sValidator(
      'query',
      z.object({
        ownerId: z.string(),
        label: z.enum(['instance', 'host', 'statusCode', 'method', 'level', 'type']),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:15:30Z'] })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2021-06-17T08:30:30Z'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/streams/owner/:ownerId',
    sValidator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/streams/owner/:ownerId',
    sValidator('param', z.object({ ownerId: z.string() })),
    sValidator(
      'json',
      z.object({
        endpoint: z
          .string()
          .meta({ description: 'The endpoint to stream logs to.' })
          .exactOptional(),
        token: z
          .string()
          .meta({ description: 'The optional token to authenticate the log stream.' })
          .exactOptional(),
        preview: z
          .enum(['send', 'drop'])
          .meta({ description: 'Whether to send logs or drop them.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/streams/owner/:ownerId',
    sValidator('param', z.object({ ownerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/streams/resource',
    sValidator(
      'query',
      z.object({
        ownerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        logStreamId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        resourceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        setting: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['send', 'drop']).meta({ description: 'Whether to send logs or drop them.' }),
            ),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/streams/resource/:resourceId',
    sValidator('param', z.object({ resourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/streams/resource/:resourceId',
    sValidator('param', z.object({ resourceId: z.string() })),
    sValidator(
      'json',
      z.object({
        endpoint: z
          .lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesEndpoint,
          )
          .exactOptional(),
        token: z
          .lazy(
            () =>
              Paths1logs1streams1owner1OwnerIdPutRequestBodyContentApplication1jsonSchemaPropertiesToken,
          )
          .exactOptional(),
        setting: z.lazy(() => Paths1logs1streams1resourceGetParameters3SchemaItems),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/streams/resource/:resourceId',
    sValidator('param', z.object({ resourceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
