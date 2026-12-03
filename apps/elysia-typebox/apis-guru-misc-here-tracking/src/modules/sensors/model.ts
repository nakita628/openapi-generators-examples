import { t, type UnwrapSchema } from 'elysia'

export const SensorsModel = {
  getSensorsV3Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
    pageToken: t.Optional(t.String()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 100 })),
  }),
  getSensorsV3Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  getSensorsV3Response200: t.Intersect(
    [
      t.Object({
        count: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 100,
            description: 'The number of items in the response.',
            default: 100,
          }),
        ),
        pageToken: t.Optional(
          t.String({
            description: 'A token that can be used to retrieve the next page of the response.',
          }),
        ),
      }),
      t.Object({
        data: t.Optional(
          t.Array(
            t.Object(
              {
                description: t.Optional(t.String()),
                id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
                name: t.Optional(t.String()),
                range: t.Optional(
                  t.Object({
                    begin: t.Number({ description: 'The lower threshold value.' }),
                    end: t.Number({ description: 'The upper threshold value.' }),
                  }),
                ),
                threshold: t.Optional(
                  t.Object({ value: t.Number({ description: 'Threshold value' }) }),
                ),
                type: t.UnionEnum(
                  [
                    'attach',
                    'battery',
                    'humidity',
                    'pressure',
                    'tamper',
                    'temperature',
                    'acceleration',
                  ],
                  { description: 'The sensor type.', default: undefined },
                ),
              },
              { description: 'Response body contains a single sensor rule object' },
            ),
          ),
        ),
      }),
    ],
    {
      description:
        'Response body contains an array of sensor rule objects, `count` indicates the number of returned sensor rules,\nand `pageToken` is the next page token if available.\n\nIf no sensor rules are found, an object with an empty data array is returned.\n',
    },
  ),
  getSensorsV3Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getSensorsV3Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getSensorsV3Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postSensorsV3Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  postSensorsV3Headers: t.Object({ 'x-request-id': t.Optional(t.String({ format: 'uuid' })) }),
  postSensorsV3Body: t.Union([
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: 0,
              maximum: 100,
              description: 'A minimum battery sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A maximum battery sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('battery', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Battery' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A minimum humidity sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('humidity', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Humidity' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: 300,
              maximum: 1500,
              description:
                'A minimum pressure sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: 300,
              maximum: 1500,
              description:
                'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('pressure', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Pressure' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: -70,
              maximum: 100,
              description:
                'A minimum temperature sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: -70,
              maximum: 100,
              description:
                'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('temperature', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Temperature' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        type: t.UnionEnum(['attach', 'tamper'], {
          description: 'The sensor type.',
          default: undefined,
        }),
      },
      { additionalProperties: false, title: 'Boolean' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        threshold: t.Object(
          {
            value: t.Number({
              minimum: 2,
              maximum: 100,
              description: 'An acceleration sensor alarm threshold value.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('acceleration', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Acceleration' },
    ),
  ]),
  postSensorsV3Response201: t.Object({
    id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
    message: t.Optional(
      t.String({ description: 'Set to `created` if the sensor rule creation was successful.' }),
    ),
  }),
  postSensorsV3Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postSensorsV3Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  postSensorsV3Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3Query: t.Object({
    projectId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
      }),
    ),
  }),
  deleteSensorsV3Headers: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
    'x-confirm': t.Literal('true'),
  }),
  deleteSensorsV3Response400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3Response401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3Response403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getSensorsV3HealthResponse200: t.Object(
    { message: t.Optional(t.String({ description: 'Health status' })) },
    { example: { message: 'healthy' } },
  ),
  getSensorsV3VersionResponse200: t.Unknown(),
  getSensorsV3BySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  getSensorsV3BySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  getSensorsV3BySensorRuleIdResponse200: t.Object(
    {
      description: t.Optional(t.String()),
      id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
      name: t.Optional(t.String()),
      range: t.Optional(
        t.Object({
          begin: t.Number({ description: 'The lower threshold value.' }),
          end: t.Number({ description: 'The upper threshold value.' }),
        }),
      ),
      threshold: t.Optional(t.Object({ value: t.Number({ description: 'Threshold value' }) })),
      type: t.UnionEnum(
        ['attach', 'battery', 'humidity', 'pressure', 'tamper', 'temperature', 'acceleration'],
        { description: 'The sensor type.', default: undefined },
      ),
    },
    { description: 'Response body contains a single sensor rule object' },
  ),
  getSensorsV3BySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getSensorsV3BySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getSensorsV3BySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  getSensorsV3BySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putSensorsV3BySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  putSensorsV3BySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  putSensorsV3BySensorRuleIdBody: t.Union([
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: 0,
              maximum: 100,
              description: 'A minimum battery sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A maximum battery sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('battery', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Battery' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A minimum humidity sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: 0,
              maximum: 100,
              description:
                'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('humidity', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Humidity' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: 300,
              maximum: 1500,
              description:
                'A minimum pressure sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: 300,
              maximum: 1500,
              description:
                'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('pressure', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Pressure' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        range: t.Object(
          {
            begin: t.Number({
              minimum: -70,
              maximum: 100,
              description:
                'A minimum temperature sensor alarm threshold value. Must be less than end.',
            }),
            end: t.Number({
              minimum: -70,
              maximum: 100,
              description:
                'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('temperature', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Temperature' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        type: t.UnionEnum(['attach', 'tamper'], {
          description: 'The sensor type.',
          default: undefined,
        }),
      },
      { additionalProperties: false, title: 'Boolean' },
    ),
    t.Object(
      {
        description: t.Optional(
          t.String({ maxLength: 1000, description: 'Sensor rule description' }),
        ),
        name: t.Optional(t.String({ maxLength: 50, description: 'Sensor rule name' })),
        threshold: t.Object(
          {
            value: t.Number({
              minimum: 2,
              maximum: 100,
              description: 'An acceleration sensor alarm threshold value.',
            }),
          },
          { additionalProperties: false },
        ),
        type: t.Literal('acceleration', { description: 'The sensor type.' }),
      },
      { additionalProperties: false, title: 'Acceleration' },
    ),
  ]),
  putSensorsV3BySensorRuleIdResponse200: t.Intersect([
    t.Object({
      message: t.Optional(
        t.String({
          description: 'The message text is "updated" if the sensor rule update was successful.',
        }),
      ),
    }),
    t.Object(
      {
        description: t.Optional(t.String()),
        id: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
        name: t.Optional(t.String()),
        range: t.Optional(
          t.Object({
            begin: t.Number({ description: 'The lower threshold value.' }),
            end: t.Number({ description: 'The upper threshold value.' }),
          }),
        ),
        threshold: t.Optional(t.Object({ value: t.Number({ description: 'Threshold value' }) })),
        type: t.UnionEnum(
          ['attach', 'battery', 'humidity', 'pressure', 'tamper', 'temperature', 'acceleration'],
          { description: 'The sensor type.', default: undefined },
        ),
      },
      { description: 'Response body contains a single sensor rule object' },
    ),
  ]),
  putSensorsV3BySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putSensorsV3BySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putSensorsV3BySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  putSensorsV3BySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3BySensorRuleIdParams: t.Object({
    sensorRuleId: t.String({ format: 'uuid', description: 'Must be a valid UUIDv4.\n' }),
  }),
  deleteSensorsV3BySensorRuleIdHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ format: 'uuid' })),
  }),
  deleteSensorsV3BySensorRuleIdResponse400: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3BySensorRuleIdResponse401: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3BySensorRuleIdResponse403: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3BySensorRuleIdResponse404: t.Object({
    code: t.Integer({ maximum: 9007199254740991, description: 'An HTTP status code' }),
    details: t.Optional(t.Unknown()),
    error: t.String({ description: 'An HTTP error description' }),
    id: t.String({
      format: 'uuid',
      description: 'An error ID that allows you to trace the error details',
    }),
    message: t.Optional(t.String({ description: 'Descriptive text that explains the error' })),
  }),
  deleteSensorsV3BySensorRuleIdResponse409: t.Object({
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

export type SensorsModel = {
  [k in keyof typeof SensorsModel]: UnwrapSchema<(typeof SensorsModel)[k]>
}
