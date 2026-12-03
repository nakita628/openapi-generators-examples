import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sensors/v3',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum battery sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum battery sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('battery').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum humidity sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('humidity').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A minimum pressure sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('pressure').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('temperature').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          type: z.enum(['attach', 'tamper']).meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          threshold: z.strictObject({
            value: z
              .number()
              .min(2)
              .max(100)
              .meta({ description: 'An acceleration sensor alarm threshold value.' }),
          }),
          type: z.literal('acceleration').meta({ description: 'The sensor type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3',
    sValidator(
      'query',
      z.object({
        projectId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'x-request-id': z.uuid().exactOptional(), 'x-confirm': z.literal('true') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sensors/v3/health', (c) => { throw new Error('Not implemented') })
  .get('/sensors/v3/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum battery sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum battery sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('battery').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A minimum humidity sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(0)
              .max(100)
              .meta({
                description:
                  'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('humidity').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A minimum pressure sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(300)
              .max(1500)
              .meta({
                description:
                  'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('pressure').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          range: z.strictObject({
            begin: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
              }),
            end: z
              .number()
              .min(-70)
              .max(100)
              .meta({
                description:
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
              }),
          }),
          type: z.literal('temperature').meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          type: z.enum(['attach', 'tamper']).meta({ description: 'The sensor type.' }),
        }),
        z.strictObject({
          description: z
            .string()
            .max(1000)
            .meta({ description: 'Sensor rule description' })
            .exactOptional(),
          name: z.string().max(50).meta({ description: 'Sensor rule name' }).exactOptional(),
          threshold: z.strictObject({
            value: z
              .number()
              .min(2)
              .max(100)
              .meta({ description: 'An acceleration sensor alarm threshold value.' }),
          }),
          type: z.literal('acceleration').meta({ description: 'The sensor type.' }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      z.object({ sensorRuleId: z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }) }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
