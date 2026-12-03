import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema),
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
      toStandardSchemaV1(
        Type.Object({
          'field[]': Type.Optional(
            Type.Array(Type.Union([Type.Literal('chargeState'), Type.Literal('location')])),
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
                toStandardSchemaV1(
                  Type.Object({
                    chargeState: Type.Optional(
                      Type.Object({
                        chargeRate: Type.Optional(
                          Type.Number({
                            minimum: 0,
                            description:
                              'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
                            examples: [40.1],
                          }),
                        ),
                        isCharging: Type.Optional(
                          Type.Boolean({
                            description: 'Current charging status',
                            examples: [false],
                          }),
                        ),
                        isPluggedIn: Type.Optional(
                          Type.Boolean({
                            description:
                              'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
                            examples: [true],
                          }),
                        ),
                      }),
                    ),
                    id: Type.Optional(Type.String({ description: 'Charger ID' })),
                    information: Type.Optional(
                      Type.Object(
                        {
                          brand: Type.Optional(
                            Type.String({ description: 'Charger brand', examples: ['Easee'] }),
                          ),
                          id: Type.Optional(
                            Type.String({
                              description: 'Charger ID',
                              examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
                            }),
                          ),
                          model: Type.Optional(
                            Type.String({ description: 'Charger model', examples: ['Home'] }),
                          ),
                          year: Type.Optional(
                            Type.Integer({
                              description: 'Charger production year',
                              examples: [2020],
                            }),
                          ),
                        },
                        { description: 'Descriptive information about the Charger' },
                      ),
                    ),
                    isReachable: Type.Optional(
                      Type.Boolean({ description: 'Is the charger currently reachable?' }),
                    ),
                    lastSeen: Type.Optional(
                      Type.String({
                        format: 'date',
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
      toStandardSchemaV1(Type.Object({ chargerId: Type.String({ minLength: 1 }) })),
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
      toStandardSchemaV1(Type.Object({ chargerId: Type.String({ minLength: 1 }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('START'), Type.Literal('STOP')], {
            description: 'Charging action to perform',
            examples: ['START'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
