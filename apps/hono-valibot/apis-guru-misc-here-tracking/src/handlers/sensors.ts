import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
    sValidator(
      'query',
      v.object({
        projectId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        ),
        pageToken: v.optional(v.string()),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sensors/v3',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A minimum battery sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A maximum battery sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('battery'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A minimum humidity sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('humidity'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
              v.description(
                'A minimum pressure sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
              v.description(
                'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('pressure'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
              v.description(
                'A minimum temperature sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
              v.description(
                'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('temperature'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          type: v.pipe(v.picklist(['attach', 'tamper']), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          threshold: v.strictObject({
            value: v.pipe(
              v.pipe(v.number(), v.minValue(2), v.maxValue(100)),
              v.description('An acceleration sensor alarm threshold value.'),
            ),
          }),
          type: v.pipe(v.literal('acceleration'), v.description('The sensor type.')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3',
    sValidator(
      'query',
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'x-request-id': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'x-confirm': v.literal('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sensors/v3/health', (c) => { throw new Error('Not implemented') })
  .get('/sensors/v3/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A minimum battery sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A maximum battery sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('battery'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A minimum humidity sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
              v.description(
                'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('humidity'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
              v.description(
                'A minimum pressure sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(300), v.maxValue(1500)),
              v.description(
                'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('pressure'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          range: v.strictObject({
            begin: v.pipe(
              v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
              v.description(
                'A minimum temperature sensor alarm threshold value. Must be less than end.',
              ),
            ),
            end: v.pipe(
              v.pipe(v.number(), v.minValue(-70), v.maxValue(100)),
              v.description(
                'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
              ),
            ),
          }),
          type: v.pipe(v.literal('temperature'), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          type: v.pipe(v.picklist(['attach', 'tamper']), v.description('The sensor type.')),
        }),
        v.strictObject({
          description: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Sensor rule description'),
            ),
          ),
          name: v.optional(
            v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('Sensor rule name')),
          ),
          threshold: v.strictObject({
            value: v.pipe(
              v.pipe(v.number(), v.minValue(2), v.maxValue(100)),
              v.description('An acceleration sensor alarm threshold value.'),
            ),
          }),
          type: v.pipe(v.literal('acceleration'), v.description('The sensor type.')),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      v.object({
        sensorRuleId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Must be a valid UUIDv4.\n'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-request-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
