import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sensors/v3',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Sensor rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Sensor rule name'),
                  range: type({
                    begin: type('number >= 0 & number <= 100').describe(
                      'A minimum battery sensor alarm threshold value. Must be less than end.',
                    ),
                    end: type('number >= 0 & number <= 100').describe(
                      'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                    ),
                    '+': 'reject',
                  }),
                  type: type("'battery'").describe('The sensor type.'),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Sensor rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Sensor rule name'),
                  range: type({
                    begin: type('number >= 0 & number <= 100').describe(
                      'A minimum humidity sensor alarm threshold value. Must be less than end.',
                    ),
                    end: type('number >= 0 & number <= 100').describe(
                      'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                    ),
                    '+': 'reject',
                  }),
                  type: type("'humidity'").describe('The sensor type.'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Sensor rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Sensor rule name'),
                range: type({
                  begin: type('number >= 300 & number <= 1500').describe(
                    'A minimum pressure sensor alarm threshold value. Must be less than end.',
                  ),
                  end: type('number >= 300 & number <= 1500').describe(
                    'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                  ),
                  '+': 'reject',
                }),
                type: type("'pressure'").describe('The sensor type.'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Sensor rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Sensor rule name'),
              range: type({
                begin: type('number >= -70 & number <= 100').describe(
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
                ),
                end: type('number >= -70 & number <= 100').describe(
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                ),
                '+': 'reject',
              }),
              type: type("'temperature'").describe('The sensor type.'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Sensor rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Sensor rule name'),
            type: type("'attach' | 'tamper'").describe('The sensor type.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Sensor rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Sensor rule name'),
          threshold: type({
            value: type('number >= 2 & number <= 100').describe(
              'An acceleration sensor alarm threshold value.',
            ),
            '+': 'reject',
          }),
          type: type("'acceleration'").describe('The sensor type.'),
          '+': 'reject',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3',
    sValidator(
      'query',
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid', 'x-confirm': "'true'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sensors/v3/health', (c) => { throw new Error('Not implemented') })
  .get('/sensors/v3/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Sensor rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Sensor rule name'),
                  range: type({
                    begin: type('number >= 0 & number <= 100').describe(
                      'A minimum battery sensor alarm threshold value. Must be less than end.',
                    ),
                    end: type('number >= 0 & number <= 100').describe(
                      'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                    ),
                    '+': 'reject',
                  }),
                  type: type("'battery'").describe('The sensor type.'),
                  '+': 'reject',
                }),
              ).or(
                type({
                  'description?': type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('Sensor rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Sensor rule name'),
                  range: type({
                    begin: type('number >= 0 & number <= 100').describe(
                      'A minimum humidity sensor alarm threshold value. Must be less than end.',
                    ),
                    end: type('number >= 0 & number <= 100').describe(
                      'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                    ),
                    '+': 'reject',
                  }),
                  type: type("'humidity'").describe('The sensor type.'),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                'description?': type('string')
                  .narrow(
                    (data, ctx) =>
                      [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                  )
                  .describe('Sensor rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Sensor rule name'),
                range: type({
                  begin: type('number >= 300 & number <= 1500').describe(
                    'A minimum pressure sensor alarm threshold value. Must be less than end.',
                  ),
                  end: type('number >= 300 & number <= 1500').describe(
                    'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                  ),
                  '+': 'reject',
                }),
                type: type("'pressure'").describe('The sensor type.'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Sensor rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Sensor rule name'),
              range: type({
                begin: type('number >= -70 & number <= 100').describe(
                  'A minimum temperature sensor alarm threshold value. Must be less than end.',
                ),
                end: type('number >= -70 & number <= 100').describe(
                  'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                ),
                '+': 'reject',
              }),
              type: type("'temperature'").describe('The sensor type.'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Sensor rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Sensor rule name'),
            type: type("'attach' | 'tamper'").describe('The sensor type.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            )
            .describe('Sensor rule description'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
            .describe('Sensor rule name'),
          threshold: type({
            value: type('number >= 2 & number <= 100').describe(
              'An acceleration sensor alarm threshold value.',
            ),
            '+': 'reject',
          }),
          type: type("'acceleration'").describe('The sensor type.'),
          '+': 'reject',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }),
    ),
    sValidator('header', type({ 'x-request-id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
