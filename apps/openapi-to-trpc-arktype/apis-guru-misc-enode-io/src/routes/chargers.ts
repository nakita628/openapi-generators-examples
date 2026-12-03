import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const chargersRouter = t.router({
  getChargers: t.procedure
    .input(type({ 'field[]?': type("'chargeState' | 'location'").array() }))
    .output(type(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChargersChargerId: t.procedure
    .input(
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(
      type({
        'chargeState?': type({
          'chargeRate?': type('number >= 0').describe(
            'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
          ),
          'isCharging?': type('boolean').describe('Current charging status'),
          'isPluggedIn?': type('boolean').describe(
            'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
          ),
        }),
        'id?': type('string').describe('Charger ID'),
        'information?': type({
          'brand?': type('string').describe('Charger brand'),
          'id?': type('string').describe('Charger ID'),
          'model?': type('string').describe('Charger model'),
          'year?': type('number.integer').describe('Charger production year'),
        }).describe('Descriptive information about the Charger'),
        'isReachable?': type('boolean').describe('Is the charger currently reachable?'),
        'lastSeen?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The last time the charger was successfully communicated with'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChargersChargerIdCharging: t.procedure
    .input(
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        action: type("'START' | 'STOP'").describe('Charging action to perform'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
