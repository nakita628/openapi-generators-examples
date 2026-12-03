import { t, type UnwrapSchema } from 'elysia'

export const RouteModel = {
  appApiIcaroEndpointsICAROAmbientDoseQuery: t.Object({
    origin: t.String({ example: 'YSSY' }),
    destination: t.String({ example: '33.94250107,-118.4079971' }),
    altitude: t.Optional(t.Number({ example: 10.1 })),
    duration: t.Optional(t.Number({ example: 5 })),
    initial_altitude: t.Optional(t.Number({ example: 0 })),
    cruising_altitudes: t.Optional(t.Array(t.Number(), { example: [10, 15] })),
    climb_times: t.Optional(t.Array(t.Number(), { example: [0.1, 0.5] })),
    cruising_times: t.Optional(t.Array(t.Number(), { example: [1, 2] })),
    descent_time: t.Optional(t.Number({ example: 0.5 })),
    final_altitude: t.Optional(t.Number({ example: 0 })),
    year: t.Integer({ maximum: 9007199254740991, example: 2019 }),
    month: t.Integer({ maximum: 9007199254740991, example: 5 }),
    day: t.Integer({ maximum: 9007199254740991, example: 21 }),
  }),
  appApiIcaroEndpointsICAROAmbientDoseResponse200: t.Object(
    {
      dose: t.Optional(
        t.Object({
          date: t.Optional(t.String()),
          destination: t.Optional(t.String()),
          origin: t.Optional(t.String()),
          units: t.Optional(t.String()),
          value: t.Optional(t.Number()),
        }),
      ),
    },
    {
      example: {
        dose: {
          date: '21/05/2019',
          destination: '33.94250107,-118.4079971',
          origin: 'YSSY',
          units: 'uSv',
          value: 10.911498908287665,
        },
      },
    },
  ),
  appApiIcaroEndpointsICAROEffectiveDoseQuery: t.Object({
    origin: t.String({ example: 'YSSY' }),
    destination: t.String({ example: '33.94250107,-118.4079971' }),
    altitude: t.Optional(t.Number({ example: 10.1 })),
    duration: t.Optional(t.Number({ example: 5 })),
    initial_altitude: t.Optional(t.Number({ example: 0 })),
    cruising_altitudes: t.Optional(t.Array(t.Number(), { example: [10, 15] })),
    climb_times: t.Optional(t.Array(t.Number(), { example: [0.1, 0.5] })),
    cruising_times: t.Optional(t.Array(t.Number(), { example: [1, 2] })),
    descent_time: t.Optional(t.Number({ example: 0.5 })),
    final_altitude: t.Optional(t.Number({ example: 0 })),
    year: t.Integer({ maximum: 9007199254740991, example: 2019 }),
    month: t.Integer({ maximum: 9007199254740991, example: 5 }),
    day: t.Integer({ maximum: 9007199254740991, example: 21 }),
  }),
  appApiIcaroEndpointsICAROEffectiveDoseResponse200: t.Object(
    {
      dose: t.Optional(
        t.Object({
          date: t.Optional(t.String()),
          destination: t.Optional(t.String()),
          origin: t.Optional(t.String()),
          units: t.Optional(t.String()),
          value: t.Optional(t.Number()),
        }),
      ),
    },
    {
      example: {
        dose: {
          date: '21/05/2019',
          destination: '33.94250107,-118.4079971',
          origin: 'YSSY',
          units: 'uSv',
          value: 9.90406659800017,
        },
      },
    },
  ),
} as const

export type RouteModel = { [k in keyof typeof RouteModel]: UnwrapSchema<(typeof RouteModel)[k]> }
