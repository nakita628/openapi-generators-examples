import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sensorsRouter = t.router({
  getSensorsV3: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type(
        type({
          'count?': type('number.integer >= 0 & number.integer <= 100').describe(
            'The number of items in the response.',
          ),
          'pageToken?': type('string').describe(
            'A token that can be used to retrieve the next page of the response.',
          ),
        }),
      )
        .and(
          type({
            'data?': type(
              type({
                'description?': 'string',
                id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
                'name?': 'string',
                'range?': type({
                  begin: type('number').describe('The lower threshold value.'),
                  end: type('number').describe('The upper threshold value.'),
                }),
                'threshold?': type({ value: type('number').describe('Threshold value') }),
                type: type(
                  "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
                ).describe('The sensor type.'),
              }).describe('Response body contains a single sensor rule object'),
            ).array(),
          }),
        )
        .describe(
          'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
        ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSensorsV3: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        body: type(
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
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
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
      }),
    )
    .output(
      type({
        id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        'message?': type('string').describe(
          'Set to `created` if the sensor rule creation was successful.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSensorsV3Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSensorsV3Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSensorsV3SensorRuleId: t.procedure
    .input(type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
    .output(
      type({
        'description?': 'string',
        id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        'name?': 'string',
        'range?': type({
          begin: type('number').describe('The lower threshold value.'),
          end: type('number').describe('The upper threshold value.'),
        }),
        'threshold?': type({ value: type('number').describe('Threshold value') }),
        type: type(
          "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
        ).describe('The sensor type.'),
      }).describe('Response body contains a single sensor rule object'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSensorsV3SensorRuleId: t.procedure
    .input(
      type({
        sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
        body: type(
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
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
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
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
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
      }),
    )
    .output(
      type(
        type({
          'message?': type('string').describe(
            'The message text is "updated" if the sensor rule update was successful.',
          ),
        }),
      ).and(
        type({
          'description?': 'string',
          id: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
          'name?': 'string',
          'range?': type({
            begin: type('number').describe('The lower threshold value.'),
            end: type('number').describe('The upper threshold value.'),
          }),
          'threshold?': type({ value: type('number').describe('Threshold value') }),
          type: type(
            "'attach' | 'battery' | 'humidity' | 'pressure' | 'tamper' | 'temperature' | 'acceleration'",
          ).describe('The sensor type.'),
        }).describe('Response body contains a single sensor rule object'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSensorsV3SensorRuleId: t.procedure
    .input(type({ sensorRuleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
