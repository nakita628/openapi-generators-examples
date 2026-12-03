import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ClientAccessTokenSecurityScheme = {
  description:
    'A `ClientAccessToken` access token is obtained via the [OAuth 2.0 Client Credentials grant](https://www.oauth.com/oauth2-servers/access-tokens/client-credentials/)\n\nWhen accessing protected resources, the token should be provided in a Bearer authorization header as specified in [RFC6750](https://tools.ietf.org/html/rfc6750#section-2.1)\n\nExample:\n```\nDELETE /users/xyz HTTP/1.1\nAuthorization: Bearer yQ89j3LAnqBx42gWGUl4v-jxoS1mfTAH3Q52WTGrExw.zgRcRrE6KRKUgVQEVr2Pifub8Z7trCZrobKjvhGIOTI\n```\n\nYou can read more about obtaining this token in the [Authorization](#section/Authorization) section\n',
  flows: { clientCredentials: { scopes: {}, tokenUrl: 'https://link.test.enode.io/oauth2/token' } },
  type: 'oauth2',
}
export const UserAccessTokenSecurityScheme = {
  description:
    'A `UserAccessToken` access token is obtained via the [OAuth 2.0 Authorization Code grant](https://www.oauth.com/oauth2-servers/access-tokens/authorization-code-request/)\n\nThis token represents the authorization for the bearer to access resources on behalf of the user who authorized it. This authorization is further limited by scopes. When relevant, the `scope` required by each endpoint is listed in the documentation for that endpoint.\n\nWhen accessing protected resources, the token should be provided in a Bearer authorization header as specified in [RFC6750](https://tools.ietf.org/html/rfc6750#section-2.1)\n\nExample:\n```\nGET /vehicles HTTP/1.1\nAuthorization: Bearer yQ89j3LAnqBx42gWGUl4v-jxoS1mfTAH3Q52WTGrExw.zgRcRrE6KRKUgVQEVr2Pifub8Z7trCZrobKjvhGIOTI\n```\n\nYou can read more about obtaining this token in the [Authorization](#section/Authorization) section\n',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://link.test.enode.io/oauth2/auth',
      scopes: {
        all: 'Read and write all resources',
        'charger:charge_state': 'Read charger charge state',
        'charger:information': 'Read charger information',
        charging_location: "Read & write user's charging locations",
        'control:charger:charging': 'Control charger charging',
        'control:vehicle:charging': 'Control vehicle charging',
        'vehicle:charge_state': 'Read vehicle charge state',
        'vehicle:information': 'Read vehicle information',
        'vehicle:location': 'Read vehicle location',
        'vehicle:odometer': 'Read vehicle odometer',
        'vehicle:smart_charging_policy': 'Read & write vehicle smart charging policy',
      },
      tokenUrl: 'https://link.test.enode.io/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getChargersHandler = defineHandler({
  query: v.partial(
    v.object({
      'field[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['chargeState', 'location'])),
      ),
    }),
  ),
  response: v.array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema),
})

export const getChargersChargerIdHandler = defineHandler({
  param: v.object({ chargerId: v.pipe(v.string(), v.minCodePoints(1)) }),
  response: v.partial(
    v.object({
      chargeState: v.partial(
        v.object({
          chargeRate: v.pipe(
            v.pipe(v.number(), v.minValue(0)),
            v.description(
              'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
            ),
            v.metadata({ examples: [40.1] }),
          ),
          isCharging: v.pipe(
            v.boolean(),
            v.description('Current charging status'),
            v.metadata({ examples: [false] }),
          ),
          isPluggedIn: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.description('Charger ID')),
      information: v.pipe(
        v.partial(
          v.object({
            brand: v.pipe(
              v.string(),
              v.description('Charger brand'),
              v.metadata({ examples: ['Easee'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('Charger ID'),
              v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
            ),
            model: v.pipe(
              v.string(),
              v.description('Charger model'),
              v.metadata({ examples: ['Home'] }),
            ),
            year: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Charger production year'),
              v.metadata({ examples: [2020] }),
            ),
          }),
        ),
        v.description('Descriptive information about the Charger'),
      ),
      isReachable: v.pipe(v.boolean(), v.description('Is the charger currently reachable?')),
      lastSeen: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The last time the charger was successfully communicated with'),
      ),
    }),
  ),
})

export const postChargersChargerIdChargingHandler = defineHandler({
  param: v.object({ chargerId: v.pipe(v.string(), v.minCodePoints(1)) }),
  json: v.object({
    action: v.pipe(
      v.picklist(['START', 'STOP']),
      v.description('Charging action to perform'),
      v.metadata({ examples: ['START'] }),
    ),
  }),
})

export const getChargingLocationsHandler = defineHandler({
  response: v.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
})

export const postChargingLocationsHandler = defineHandler({
  json: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Charging Location ID'),
      v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'], readOnly: true }),
    ),
    latitude: v.optional(
      v.pipe(
        v.number(),
        v.description('Latitude in degrees'),
        v.metadata({ examples: [59.911491] }),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.number(),
        v.description('Longitude in degrees'),
        v.metadata({ examples: [10.757933] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('User-supplied name for the Charging Location'),
        v.metadata({ examples: ['Home'] }),
      ),
    ),
  }),
  response: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
})

export const getChargingLocationsChargingLocationIdHandler = defineHandler({
  param: v.object({ chargingLocationId: v.string() }),
  response: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
})

export const putChargingLocationsChargingLocationIdHandler = defineHandler({
  param: v.object({ chargingLocationId: v.string() }),
  json: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
  response: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
})

export const deleteChargingLocationsChargingLocationIdHandler = defineHandler({
  param: v.object({ chargingLocationId: v.string() }),
})

export const getHealthReadyHandler = defineHandler({})

export const getHealthVendorsHandler = defineHandler({
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            displayName: v.pipe(
              v.string(),
              v.description('Displayable name of the Vendor'),
              v.metadata({ examples: ['Tesla'] }),
            ),
            status: v.pipe(
              v.picklist(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE']),
              v.description('Ready-state of the Vendor'),
              v.metadata({ examples: ['READY'] }),
            ),
            vendor: Paths1me1vendors1VendorDeleteParameters0Schema,
          }),
        ),
        v.description('Vendor status and metadata'),
      ),
    ),
    v.metadata({
      examples: [
        [
          { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
          { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
          { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
        ],
      ],
    }),
  ),
})

export const getMeHandler = defineHandler({
  response: v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['123456789-ABc'] }),
      ),
      linkedVendors: v.array(
        v.partial(
          v.object({
            isValid: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
              ),
            ),
            vendor: Paths1me1vendors1VendorDeleteParameters0Schema,
          }),
        ),
      ),
    }),
  ),
})

export const deleteMeVendorsVendorHandler = defineHandler({
  param: v.object({
    vendor: v.pipe(
      v.picklist(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN']),
      v.description('Vendor ID'),
      v.metadata({ examples: ['TESLA'] }),
    ),
  }),
})

export const getStatisticsChargingHandler = defineHandler({
  query: v.object({
    resolution: v.optional(v.picklist(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']), 'DAY'),
    startDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    vehicleId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    chargingLocationId: v.optional(v.string()),
  }),
  response: v.pipe(
    v.array(
      v.object({
        costSum: v.pipe(
          v.number(),
          v.description('Total cost in <CURRENCY>'),
          v.metadata({ examples: [3.14] }),
        ),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The start date of this sample within the timeseries'),
        ),
        kw: v.pipe(
          v.object({
            max: v.pipe(v.number(), v.metadata({ examples: [78] })),
            mean: v.pipe(v.number(), v.metadata({ examples: [61] })),
            min: v.pipe(v.number(), v.metadata({ examples: [0] })),
          }),
          v.description('Aggregate statistics for charge rate in kW'),
        ),
        kwhSum: v.pipe(
          v.number(),
          v.description('Total power consumption in kWh'),
          v.metadata({ examples: [120] }),
        ),
        price: v.pipe(
          v.object({
            max: v.pipe(v.number(), v.metadata({ examples: [78] })),
            mean: v.pipe(v.number(), v.metadata({ examples: [61] })),
            min: v.pipe(v.number(), v.metadata({ examples: [0] })),
          }),
          v.description('Aggregate statistics for power price (<CURRENCY> per kWh)'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        [
          {
            costSum: 3.14,
            date: '2021-01-19T09:37:36.845Z',
            kw: { max: 78, mean: 61, min: 0 },
            kwhSum: 120,
            price: { max: 14.4, mean: 14.1, min: 13.8 },
          },
        ],
      ],
    }),
  ),
})

export const deleteUsersUserIdHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.minCodePoints(1)) }),
})

export const deleteUsersUserIdAuthorizationHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.minCodePoints(1)) }),
})

export const postUsersUserIdLinkHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.minCodePoints(1)) }),
  json: v.object({
    forceLanguage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
        ),
        v.metadata({ examples: ['nb-NO'] }),
      ),
    ),
    linkMultiple: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
      ),
    ),
    userImage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
        ),
        v.metadata({ examples: ['https://cdn.website.example/user/x/profile.jpg'] }),
      ),
    ),
    userName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
        ),
        v.metadata({ examples: ['Ola'] }),
      ),
    ),
    vendor: v.optional(
      v.pipe(
        v.picklist(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN']),
        v.description(
          'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
        ),
        v.metadata({ examples: ['TESLA'] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      linkState: v.pipe(
        v.string(),
        v.metadata({ examples: ['ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG'] }),
      ),
    }),
  ),
})

export const getVehiclesHandler = defineHandler({
  query: v.partial(
    v.object({
      'field[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.lazy(() => Paths1vehicles1VehicleIdGetParameters1)),
      ),
    }),
  ),
  response: v.array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema),
})

export const getVehiclesVehicleIdHandler = defineHandler({
  param: v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.partial(
    v.object({
      'field[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist(['smartChargingPolicy', 'chargeState', 'location', 'information', 'odometer']),
        ),
      ),
    }),
  ),
  response: v.object({
    chargeState: v.optional(
      Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
    ),
    chargingLocationId: v.pipe(
      v.string(),
      v.description('Id of the charging location the vehicle is currently positioned at (if any)'),
      v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
    ),
    id: v.pipe(v.string(), v.description('Vehicle ID')),
    information: v.optional(
      Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
    ),
    isReachable: v.pipe(v.boolean(), v.description('Is the vehicle currently reachable?')),
    lastSeen: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The last time vehicle was successfully communicated with'),
    ),
    location: v.optional(
      Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
    ),
    odometer: v.optional(
      Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
    ),
    smartChargingPolicy: v.optional(
      Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
    ),
  }),
})

export const getVehiclesVehicleIdChargeStateHandler = defineHandler({
  response: v.partial(
    v.object({
      batteryCapacity: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
        ),
        v.metadata({ examples: [73.21] }),
      ),
      batteryLevel: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description('Remaining battery in percent'),
        v.metadata({ examples: ['38'] }),
      ),
      chargeLimit: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description('Charge limit, as a percent of `batteryCapacity`.'),
        v.metadata({ examples: [80] }),
      ),
      chargeRate: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        ),
        v.metadata({ examples: [40.1] }),
      ),
      chargeTimeRemaining: v.pipe(
        v.number(),
        v.description(
          'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        ),
        v.metadata({ examples: [319] }),
      ),
      isCharging: v.pipe(
        v.boolean(),
        v.description('Current charging status of the vehicle'),
        v.metadata({ examples: [false] }),
      ),
      isChargingReasons: v.pipe(
        v.array(
          v.union([
            v.custom<{ override: true }>(
              (input) =>
                typeof input === 'object' &&
                input !== null &&
                !Array.isArray(input) &&
                Object.keys(input).length === 1 &&
                Object.hasOwn(input, 'override') &&
                Reflect.get(input, 'override') === true,
            ),
            v.literal('DEFAULT'),
          ]),
        ),
        v.description(
          'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
        ),
        v.metadata({ examples: [['SMART_CHARGING_DELAY']] }),
      ),
      isPluggedIn: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
        ),
        v.metadata({ examples: [true] }),
      ),
      range: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('Estimated remaining kilometers'),
        v.metadata({ examples: ['127.5'] }),
      ),
    }),
  ),
})

export const postVehiclesVehicleIdChargingHandler = defineHandler({})

export const getVehiclesVehicleIdInformationHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        brand: v.pipe(
          v.string(),
          v.description('Vehicle brand'),
          v.metadata({ examples: ['Tesla'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('Vehicle ID'),
          v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
        ),
        model: v.pipe(
          v.string(),
          v.description('Vehicle model'),
          v.metadata({ examples: ['Model S P85'] }),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Vehicle production year'),
          v.metadata({ examples: [2020] }),
        ),
      }),
    ),
    v.description('Descriptive information about the Vehicle'),
  ),
})

export const getVehiclesVehicleIdLocationHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        lastUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('ISO8601 UTC timestamp of last received location'),
          v.metadata({ examples: ['2020-04-07T17:04:26Z'] }),
        ),
        latitude: v.pipe(
          v.number(),
          v.description('Latitude in degrees'),
          v.metadata({ examples: [59.911491] }),
        ),
        longitude: v.pipe(
          v.number(),
          v.description('Longitude in degrees'),
          v.metadata({ examples: [10.757933] }),
        ),
      }),
    ),
    v.description("Vehicle's GPS coordinates with timestamp"),
  ),
})

export const getVehiclesVehicleIdOdometerHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        distance: v.pipe(
          v.number(),
          v.description('Odometer in kilometers'),
          v.metadata({ examples: [24650] }),
        ),
        lastUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('ISO8601 UTC timestamp of last received odometer update'),
          v.metadata({ examples: ['2020-01-07T16:21:76Z'] }),
        ),
      }),
    ),
    v.description("Vehicle's odometer with timestamp"),
  ),
})

export const getVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  response: Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
})

export const putVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  param: v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) }),
  json: v.partial(
    v.object({
      deadline: v.pipe(
        v.pipe(v.string(), v.regex(/\d{2}:\d{2}/)),
        v.description(
          'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
        ),
        v.metadata({ examples: ['08:00'] }),
      ),
      isEnabled: v.pipe(
        v.boolean(),
        v.description(
          "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
})

export const postVehiclesVehicleIdWatchHandler = defineHandler({
  param: v.object({ vehicleId: v.pipe(v.string(), v.minCodePoints(1)) }),
  json: v.partial(
    v.object({
      properties: v.pipe(
        v.picklist([
          'BATTERY_LEVEL',
          'RANGE',
          'IS_PLUGGED_IN',
          'IS_CHARGING',
          'IS_CHARGING_REASONS',
          'LOCATION',
        ]),
        v.description('Array of vehicle properties to watch'),
        v.metadata({ examples: [['LOCATION', 'BATTERY_LEVEL']] }),
      ),
    }),
  ),
  response: Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema,
})

export const putWebhooksFirehoseHandler = defineHandler({
  json: v.partial(
    v.object({
      secret: v.pipe(
        v.string(),
        v.description('A cryptographically secure secret, generated and provided by your client'),
        v.metadata({ examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'The HTTPS url to which Enode should POST the event payload when a watched property changes',
        ),
        v.metadata({ examples: ['https://brainpower.co/enode-webhooks/firehose'] }),
      ),
    }),
  ),
})

export const postWebhooksFirehoseTestHandler = defineHandler({})
