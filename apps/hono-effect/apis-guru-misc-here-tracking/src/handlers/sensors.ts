import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const sensorsHandler = new Hono()
  .get(
    '/sensors/v3',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sensors/v3',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A minimum battery sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('battery').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A minimum humidity sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('humidity').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(300),
                    Schema.isLessThanOrEqualTo(1500),
                  ).annotate({
                    description:
                      'A minimum pressure sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(300),
                    Schema.isLessThanOrEqualTo(1500),
                  ).annotate({
                    description:
                      'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('pressure').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-70),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A minimum temperature sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-70),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('temperature').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              type: Schema.Literals(['attach', 'tamper']).annotate({
                description: 'The sensor type.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['description', 'name', 'type'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  value: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(2),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({ description: 'An acceleration sensor alarm threshold value.' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['value'].includes(key)),
                ),
              ),
              type: Schema.Literal('acceleration').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'x-confirm': Schema.Literal('true'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sensors/v3/health', (c) => { throw new Error('Not implemented') })
  .get('/sensors/v3/version', (c) => { throw new Error('Not implemented') })
  .get(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A minimum battery sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A maximum battery sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('battery').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A minimum humidity sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A maximum humidity sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('humidity').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(300),
                    Schema.isLessThanOrEqualTo(1500),
                  ).annotate({
                    description:
                      'A minimum pressure sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(300),
                    Schema.isLessThanOrEqualTo(1500),
                  ).annotate({
                    description:
                      'A maximum pressure sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('pressure').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              range: Schema.StructWithRest(
                Schema.Struct({
                  begin: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-70),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A minimum temperature sensor alarm threshold value. Must be less than end.',
                  }),
                  end: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(-70),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({
                    description:
                      'A maximum temperature sensor alarm threshold value. Must be greater than begin.',
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['begin', 'end'].includes(key)),
                ),
              ),
              type: Schema.Literal('temperature').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'range', 'type'].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              type: Schema.Literals(['attach', 'tamper']).annotate({
                description: 'The sensor type.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['description', 'name', 'type'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 1000, {
                    expected: 'a string of at most 1000 characters',
                  }),
                ).annotate({ description: 'Sensor rule description' }),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 50, {
                    expected: 'a string of at most 50 characters',
                  }),
                ).annotate({ description: 'Sensor rule name' }),
              ),
              threshold: Schema.StructWithRest(
                Schema.Struct({
                  value: Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(2),
                    Schema.isLessThanOrEqualTo(100),
                  ).annotate({ description: 'An acceleration sensor alarm threshold value.' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['value'].includes(key)),
                ),
              ),
              type: Schema.Literal('acceleration').annotate({ description: 'The sensor type.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['description', 'name', 'threshold', 'type'].includes(key),
              ),
            ),
          ),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sensors/v3/:sensorRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorRuleId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Must be a valid UUIDv4.\n',
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
