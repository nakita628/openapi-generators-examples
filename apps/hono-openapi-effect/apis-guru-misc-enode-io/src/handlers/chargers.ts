import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    describeRoute({
      operationId: 'getChargers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema,
                  ),
                ),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['charger:charge_state'] },
        { UserAccessToken: ['charger:information'] },
      ],
      summary: 'List Chargers',
      tags: ['Chargers'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'field[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['chargeState', 'location']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chargers/:chargerId',
    describeRoute({
      operationId: 'getCharger',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    chargeState: Schema.optionalKey(
                      Schema.Struct({
                        chargeRate: Schema.optionalKey(
                          Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                            description:
                              'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
                            jsonSchemaExamples: [40.1],
                          }),
                        ),
                        isCharging: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Current charging status',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                        isPluggedIn: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                      }),
                    ),
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Charger ID' })),
                    information: Schema.optionalKey(
                      Schema.Struct({
                        brand: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Charger brand',
                            jsonSchemaExamples: ['Easee'],
                          }),
                        ),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Charger ID',
                            jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
                          }),
                        ),
                        model: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Charger model',
                            jsonSchemaExamples: ['Home'],
                          }),
                        ),
                        year: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Charger production year',
                            jsonSchemaExamples: [2020],
                          }),
                        ),
                      }).annotate({ description: 'Descriptive information about the Charger' }),
                    ),
                    isReachable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Is the charger currently reachable?',
                      }),
                    ),
                    lastSeen: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ).annotate({
                        description: 'The last time the charger was successfully communicated with',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['charger:charge_state'] },
        { UserAccessToken: ['charger:information'] },
      ],
      summary: 'Get Charger',
      tags: ['Chargers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargers/:chargerId/charging',
    describeRoute({
      description: 'Instruct the charger to start or stop charging',
      operationId: 'controlChargerCharging',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['control:charger:charging'] }],
      summary: 'Control Charging',
      tags: ['Chargers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals(['START', 'STOP']).annotate({
            description: 'Charging action to perform',
            jsonSchemaExamples: ['START'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
