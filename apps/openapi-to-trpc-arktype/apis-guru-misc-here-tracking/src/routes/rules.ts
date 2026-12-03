import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRulesV4: t.procedure
    .input(
      type({
        'projectId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
          ),
        'pageToken?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        count: type('number.integer >= 0 & number.integer <= 100').describe(
          'Number of items returned in the response',
        ),
        items: type(
          type({
            rule: type(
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
                          .describe('Rule description'),
                        'name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Rule name'),
                        threshold: type({
                          durationS: type(
                            'number.integer >= 0 & number.integer <= 2147483647',
                          ).describe('Duration in seconds'),
                          '+': 'reject',
                        }).describe(
                          'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                        ),
                        type: type("'utilization'").describe('The rule type'),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        'description?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                          )
                          .describe('Rule description'),
                        'name?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          )
                          .describe('Rule name'),
                        threshold: type({
                          durationS: type(
                            'number.integer >= 0 & number.integer <= 2147483647',
                          ).describe('Duration in seconds'),
                          '+': 'reject',
                        }).describe(
                          'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                        ),
                        type: type("'detention'").describe('The rule type'),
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
                        .describe('Rule description'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                        )
                        .describe('Rule name'),
                      threshold: type({
                        durationS: type(
                          'number.integer >= 0 & number.integer <= 2147483647',
                        ).describe('Duration in seconds'),
                        '+': 'reject',
                      }).describe(
                        'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                      ),
                      type: type("'dwelling'").describe('The rule type'),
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
                      .describe('Rule description'),
                    geofenceId: type('string.uuid').describe('Geofence ID'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      'maxVolume?': type('number.integer >= 0').describe(
                        'A maximum volume of stock',
                      ),
                      'minVolume?': type('number.integer >= 0').describe(
                        'A minimum volume of stock',
                      ),
                      '+': 'reject',
                    }),
                    type: type("'stock'").describe('The rule type'),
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
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  type: type("'online'").describe('The rule type'),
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
                  .describe('Rule description'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                  ),
                  'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                  ),
                  '+': 'reject',
                }),
                type: type("'shipmentSchedule'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
            ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
          }),
        ).array(),
        limit: type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of items as specified in request',
        ),
        'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRulesV4: t.procedure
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
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                    ),
                    type: type("'utilization'").describe('The rule type'),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                    ),
                    type: type("'detention'").describe('The rule type'),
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
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                  ),
                  type: type("'dwelling'").describe('The rule type'),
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
                  .describe('Rule description'),
                geofenceId: type('string.uuid').describe('Geofence ID'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                  'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                  '+': 'reject',
                }),
                type: type("'stock'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              type: type("'online'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            threshold: type({
              'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              ),
              'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              ),
              '+': 'reject',
            }),
            type: type("'shipmentSchedule'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesV4: t.procedure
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
  getRulesV4Health: t.procedure
    .output(type({ 'message?': type('string').describe('Health status') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesV4Version: t.procedure
    .output(
      type('unknown').describe(
        'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRulesV4RuleId: t.procedure
    .input(type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
    .output(
      type({
        rule: type(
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
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                    ),
                    type: type("'utilization'").describe('The rule type'),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                    ),
                    type: type("'detention'").describe('The rule type'),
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
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                  ),
                  type: type("'dwelling'").describe('The rule type'),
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
                  .describe('Rule description'),
                geofenceId: type('string.uuid').describe('Geofence ID'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                  'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                  '+': 'reject',
                }),
                type: type("'stock'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              type: type("'online'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            threshold: type({
              'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              ),
              'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              ),
              '+': 'reject',
            }),
            type: type("'shipmentSchedule'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
        ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRulesV4RuleId: t.procedure
    .input(
      type({
        ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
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
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                    ),
                    type: type("'utilization'").describe('The rule type'),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                    ),
                    type: type("'detention'").describe('The rule type'),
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
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                  ),
                  type: type("'dwelling'").describe('The rule type'),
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
                  .describe('Rule description'),
                geofenceId: type('string.uuid').describe('Geofence ID'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                  'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                  '+': 'reject',
                }),
                type: type("'stock'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              type: type("'online'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            threshold: type({
              'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              ),
              'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              ),
              '+': 'reject',
            }),
            type: type("'shipmentSchedule'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(
      type({
        rule: type(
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
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                    ),
                    type: type("'utilization'").describe('The rule type'),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    'description?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                      )
                      .describe('Rule description'),
                    'name?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                      )
                      .describe('Rule name'),
                    threshold: type({
                      durationS: type(
                        'number.integer >= 0 & number.integer <= 2147483647',
                      ).describe('Duration in seconds'),
                      '+': 'reject',
                    }).describe(
                      'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                    ),
                    type: type("'detention'").describe('The rule type'),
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
                    .describe('Rule description'),
                  'name?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                    )
                    .describe('Rule name'),
                  threshold: type({
                    durationS: type('number.integer >= 0 & number.integer <= 2147483647').describe(
                      'Duration in seconds',
                    ),
                    '+': 'reject',
                  }).describe(
                    'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                  ),
                  type: type("'dwelling'").describe('The rule type'),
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
                  .describe('Rule description'),
                geofenceId: type('string.uuid').describe('Geofence ID'),
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                  )
                  .describe('Rule name'),
                threshold: type({
                  'maxVolume?': type('number.integer >= 0').describe('A maximum volume of stock'),
                  'minVolume?': type('number.integer >= 0').describe('A minimum volume of stock'),
                  '+': 'reject',
                }),
                type: type("'stock'").describe('The rule type'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'description?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                )
                .describe('Rule description'),
              'name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                )
                .describe('Rule name'),
              type: type("'online'").describe('The rule type'),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'description?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Rule description'),
            'name?': type('string')
              .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
              .describe('Rule name'),
            threshold: type({
              'after?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              ),
              'before?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
                'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              ),
              '+': 'reject',
            }),
            type: type("'shipmentSchedule'").describe('The rule type'),
            '+': 'reject',
          }),
        ),
        ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRulesV4RuleId: t.procedure
    .input(type({ ruleId: type('string.uuid').describe('Must be a valid UUIDv4.\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
