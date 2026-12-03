import { t, type UnwrapSchema } from 'elysia'

export const RulesModel = {
  getRulesV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getRulesV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getRulesV4Response200: t.Object(
    {
      count: t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Number of items returned in the response',
      }),
      items: t.Array(
        t.Object({
          rule: t.Union([
            t.Object(
              {
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Rule description' }),
                ),
                name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                threshold: t.Object(
                  {
                    durationS: t.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description: 'Duration in seconds',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
                  },
                ),
                type: t.Literal('utilization', { description: 'The rule type' }),
              },
              { additionalProperties: false, title: 'Utilization' },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Rule description' }),
                ),
                name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                threshold: t.Object(
                  {
                    durationS: t.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description: 'Duration in seconds',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
                  },
                ),
                type: t.Literal('detention', { description: 'The rule type' }),
              },
              { additionalProperties: false, title: 'Detention' },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Rule description' }),
                ),
                name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                threshold: t.Object(
                  {
                    durationS: t.Integer({
                      minimum: 0,
                      maximum: 2147483647,
                      description: 'Duration in seconds',
                    }),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
                  },
                ),
                type: t.Literal('dwelling', { description: 'The rule type' }),
              },
              { additionalProperties: false, title: 'Dwelling' },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Rule description' }),
                ),
                geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
                name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                threshold: t.Object(
                  {
                    maxVolume: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
                        description: 'A maximum volume of stock',
                      }),
                    ),
                    minVolume: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
                        description: 'A minimum volume of stock',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                type: t.Literal('stock', { description: 'The rule type' }),
              },
              { additionalProperties: false, title: 'Stock' },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Rule description' }),
                ),
                name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                type: t.Literal('online', { description: 'The rule type' }),
              },
              { additionalProperties: false, title: 'Online' },
            ),
            t.Object(
              {
                description: t.Optional(
                  t.String({ maxLength: 1000, description: 'Rule description' }),
                ),
                name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
                threshold: t.Object(
                  {
                    after: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 2147483647,
                        description:
                          'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                      }),
                    ),
                    before: t.Optional(
                      t.Integer({
                        minimum: 0,
                        maximum: 2147483647,
                        description:
                          'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                      }),
                    ),
                  },
                  { additionalProperties: false },
                ),
                type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
              },
              { additionalProperties: false, title: 'Shipment Schedule' },
            ),
          ]),
          ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
        }),
      ),
      limit: t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Maximum number of items as specified in request',
      }),
      nextPageToken: t.Optional(
        t.String({ description: 'Token to fetch the next page (if exists)' }),
      ),
    },
    { additionalProperties: false },
  ),
  getRulesV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRulesV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRulesV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRulesV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postRulesV4Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  postRulesV4Body: t.Union([
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
          },
        ),
        type: t.Literal('utilization', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Utilization' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          },
        ),
        type: t.Literal('detention', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Detention' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          },
        ),
        type: t.Literal('dwelling', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Dwelling' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            maxVolume: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'A maximum volume of stock',
              }),
            ),
            minVolume: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'A minimum volume of stock',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('stock', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Stock' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        type: t.Literal('online', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Online' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            after: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              }),
            ),
            before: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Shipment Schedule' },
    ),
  ]),
  postRulesV4Response201: t.Object({
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  postRulesV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRulesV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postRulesV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  deleteRulesV4Headers: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    'x-confirm': t.Literal('true'),
  }),
  deleteRulesV4Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRulesV4HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getRulesV4VersionResponse200: t.Unknown(),
  getRulesV4ByRuleIdParams: t.Object({
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  getRulesV4ByRuleIdHeaders: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getRulesV4ByRuleIdResponse200: t.Object({
    rule: t.Union([
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              durationS: t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            },
          ),
          type: t.Literal('utilization', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Utilization' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              durationS: t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            },
          ),
          type: t.Literal('detention', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Detention' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              durationS: t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            },
          ),
          type: t.Literal('dwelling', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Dwelling' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              maxVolume: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description: 'A maximum volume of stock',
                }),
              ),
              minVolume: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description: 'A minimum volume of stock',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          type: t.Literal('stock', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Stock' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          type: t.Literal('online', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Online' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              after: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                }),
              ),
              before: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Shipment Schedule' },
      ),
    ]),
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  getRulesV4ByRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRulesV4ByRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRulesV4ByRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getRulesV4ByRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRulesV4ByRuleIdParams: t.Object({
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  putRulesV4ByRuleIdHeaders: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  putRulesV4ByRuleIdBody: t.Union([
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
          },
        ),
        type: t.Literal('utilization', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Utilization' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
          },
        ),
        type: t.Literal('detention', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Detention' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            durationS: t.Integer({
              minimum: 0,
              maximum: 2147483647,
              description: 'Duration in seconds',
            }),
          },
          {
            additionalProperties: false,
            description:
              'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
          },
        ),
        type: t.Literal('dwelling', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Dwelling' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            maxVolume: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'A maximum volume of stock',
              }),
            ),
            minVolume: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'A minimum volume of stock',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('stock', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Stock' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        type: t.Literal('online', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Online' },
    ),
    t.Object(
      {
        description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
        name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
        threshold: t.Object(
          {
            after: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
              }),
            ),
            before: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description:
                  'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
      },
      { additionalProperties: false, title: 'Shipment Schedule' },
    ),
  ]),
  putRulesV4ByRuleIdResponse200: t.Object({
    rule: t.Union([
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              durationS: t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Utilization event is triggered when the asset starts moving\nindicating that the asset is utilized, and also when the asset stops\nmoving and has been stationary for longer than the threshold duration\nindicating that the asset is unutilized.\n',
            },
          ),
          type: t.Literal('utilization', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Utilization' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              durationS: t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Detention event is triggered when the asset has been continuously stationary for longer\nthan the threshold duration.\n',
            },
          ),
          type: t.Literal('detention', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Detention' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              durationS: t.Integer({
                minimum: 0,
                maximum: 2147483647,
                description: 'Duration in seconds',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Dwelling event is triggered when the asset has been continuously inside a geofence\nfor longer than the threshold duration.\n',
            },
          ),
          type: t.Literal('dwelling', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Dwelling' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          geofenceId: t.String({ format: 'uuid', description: 'Geofence ID' }),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              maxVolume: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description: 'A maximum volume of stock',
                }),
              ),
              minVolume: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  description: 'A minimum volume of stock',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          type: t.Literal('stock', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Stock' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          type: t.Literal('online', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Online' },
      ),
      t.Object(
        {
          description: t.Optional(t.String({ maxLength: 1000, description: 'Rule description' })),
          name: t.Optional(t.String({ maxLength: 50, description: 'Rule name' })),
          threshold: t.Object(
            {
              after: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is behind the schedule',
                }),
              ),
              before: t.Optional(
                t.Integer({
                  minimum: 0,
                  maximum: 2147483647,
                  description:
                    'Allowed time deviation in seconds from the planned ETD/ETA in case the shipment is ahead of schedule',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          type: t.Literal('shipmentSchedule', { description: 'The rule type' }),
        },
        { additionalProperties: false, title: 'Shipment Schedule' },
      ),
    ]),
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  putRulesV4ByRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRulesV4ByRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRulesV4ByRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putRulesV4ByRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4ByRuleIdParams: t.Object({
    ruleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  deleteRulesV4ByRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteRulesV4ByRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4ByRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4ByRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4ByRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteRulesV4ByRuleIdResponse409: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
} as const

export type RulesModel = { [k in keyof typeof RulesModel]: UnwrapSchema<(typeof RulesModel)[k]> }
