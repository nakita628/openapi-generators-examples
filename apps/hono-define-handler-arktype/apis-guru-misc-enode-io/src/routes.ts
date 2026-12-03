import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
  query: {
    '~standard': type({
      'field[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'chargeState' | 'location'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema).array()[
      '~standard'
    ],
  },
})

export const getChargersChargerIdHandler = defineHandler({
  param: {
    '~standard': type({
      chargerId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postChargersChargerIdChargingHandler = defineHandler({
  param: {
    '~standard': type({
      chargerId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({ action: type("'START' | 'STOP'").describe('Charging action to perform') })[
      '~standard'
    ],
  },
})

export const getChargingLocationsHandler = defineHandler({
  response: {
    '~standard': type(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema).array()[
      '~standard'
    ],
  },
})

export const postChargingLocationsHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string.uuid').describe('Charging Location ID'),
      'latitude?': type('number').describe('Latitude in degrees'),
      'longitude?': type('number').describe('Longitude in degrees'),
      'name?': type('string').describe('User-supplied name for the Charging Location'),
    })['~standard'],
  },
  response: {
    '~standard': Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema['~standard'],
  },
})

export const getChargingLocationsChargingLocationIdHandler = defineHandler({
  param: { '~standard': type({ chargingLocationId: 'string' })['~standard'] },
  response: {
    '~standard': Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema['~standard'],
  },
})

export const putChargingLocationsChargingLocationIdHandler = defineHandler({
  param: { '~standard': type({ chargingLocationId: 'string' })['~standard'] },
  json: {
    '~standard': Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema['~standard'],
  },
  response: {
    '~standard': Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema['~standard'],
  },
})

export const deleteChargingLocationsChargingLocationIdHandler = defineHandler({
  param: { '~standard': type({ chargingLocationId: 'string' })['~standard'] },
})

export const getHealthReadyHandler = defineHandler({})

export const getHealthVendorsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'displayName?': type('string').describe('Displayable name of the Vendor'),
        'status?': type("'READY' | 'ELEVATED_ERROR_RATE' | 'OUTAGE'").describe(
          'Ready-state of the Vendor',
        ),
        'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
      }).describe('Vendor status and metadata'),
    ).array()['~standard'],
  },
})

export const getMeHandler = defineHandler({
  response: {
    '~standard': type({
      'id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'linkedVendors?': type(
        type({
          'isValid?': type('boolean').describe(
            'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
          ),
          'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
        }),
      ).array(),
    })['~standard'],
  },
})

export const deleteMeVendorsVendorHandler = defineHandler({
  param: {
    '~standard': type({
      vendor: type(
        "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
      ).describe('Vendor ID'),
    })['~standard'],
  },
})

export const getStatisticsChargingHandler = defineHandler({
  query: {
    '~standard': type({
      'resolution?': "'HOUR' | 'DAY' | 'WEEK' | 'MONTH' | 'YEAR'",
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'vehicleId?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'chargingLocationId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        costSum: type('number').describe('Total cost in <CURRENCY>'),
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The start date of this sample within the timeseries'),
        kw: type({ max: 'number', mean: 'number', min: 'number' }).describe(
          'Aggregate statistics for charge rate in kW',
        ),
        kwhSum: type('number').describe('Total power consumption in kWh'),
        price: type({ max: 'number', mean: 'number', min: 'number' }).describe(
          'Aggregate statistics for power price (<CURRENCY> per kWh)',
        ),
      }),
    ).array()['~standard'],
  },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
})

export const deleteUsersUserIdAuthorizationHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
})

export const postUsersUserIdLinkHandler = defineHandler({
  param: {
    '~standard': type({
      userId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'forceLanguage?': type('string').describe(
        "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
      ),
      'linkMultiple?': type('boolean').describe(
        'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
      ),
      'userImage?': type('string').describe(
        'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
      ),
      'userName?': type('string').describe(
        "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
      ),
      'vendor?': type(
        "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
      ).describe(
        'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'linkState?': 'string' })['~standard'] },
})

export const getVehiclesHandler = defineHandler({
  query: {
    '~standard': type({
      'field[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(Paths1vehicles1VehicleIdGetParameters1).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema).array()[
      '~standard'
    ],
  },
})

export const getVehiclesVehicleIdHandler = defineHandler({
  param: {
    '~standard': type({
      vehicleId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'field[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'smartChargingPolicy' | 'chargeState' | 'location' | 'information' | 'odometer'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'chargeState?':
        Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
      chargingLocationId: type('string').describe(
        'Id of the charging location the vehicle is currently positioned at (if any)',
      ),
      id: type('string').describe('Vehicle ID'),
      'information?':
        Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
      isReachable: type('boolean').describe('Is the vehicle currently reachable?'),
      lastSeen: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The last time vehicle was successfully communicated with'),
      'location?': Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
      'odometer?': Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
      'smartChargingPolicy?':
        Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
    })['~standard'],
  },
})

export const getVehiclesVehicleIdChargeStateHandler = defineHandler({
  response: {
    '~standard': type({
      'batteryCapacity?': type('number >= 0').describe(
        "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
      ),
      'batteryLevel?': type('number >= 0 & number <= 100').describe('Remaining battery in percent'),
      'chargeLimit?': type('number >= 0 & number <= 100').describe(
        'Charge limit, as a percent of `batteryCapacity`.',
      ),
      'chargeRate?': type('number >= 0').describe(
        'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
      ),
      'chargeTimeRemaining?': type('number').describe(
        'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
      ),
      'isCharging?': type('boolean').describe('Current charging status of the vehicle'),
      'isChargingReasons?': type('unknown[]').describe(
        'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
      ),
      'isPluggedIn?': type('boolean').describe(
        'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
      ),
      'range?': type('number >= 0').describe('Estimated remaining kilometers'),
    })['~standard'],
  },
})

export const postVehiclesVehicleIdChargingHandler = defineHandler({})

export const getVehiclesVehicleIdInformationHandler = defineHandler({
  response: {
    '~standard': type({
      'brand?': type('string').describe('Vehicle brand'),
      'id?': type('string').describe('Vehicle ID'),
      'model?': type('string').describe('Vehicle model'),
      'year?': type('number.integer').describe('Vehicle production year'),
    }).describe('Descriptive information about the Vehicle')['~standard'],
  },
})

export const getVehiclesVehicleIdLocationHandler = defineHandler({
  response: {
    '~standard': type({
      'lastUpdated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('ISO8601 UTC timestamp of last received location'),
      'latitude?': type('number').describe('Latitude in degrees'),
      'longitude?': type('number').describe('Longitude in degrees'),
    }).describe("Vehicle's GPS coordinates with timestamp")['~standard'],
  },
})

export const getVehiclesVehicleIdOdometerHandler = defineHandler({
  response: {
    '~standard': type({
      'distance?': type('number').describe('Odometer in kilometers'),
      'lastUpdated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('ISO8601 UTC timestamp of last received odometer update'),
    }).describe("Vehicle's odometer with timestamp")['~standard'],
  },
})

export const getVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  response: {
    '~standard':
      Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const putVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  param: {
    '~standard': type({
      vehicleId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'deadline?': type('string')
        .and(/\d{2}:\d{2}/)
        .describe(
          'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
        ),
      'isEnabled?': type('boolean').describe(
        "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
      ),
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema[
        '~standard'
      ],
  },
})

export const postVehiclesVehicleIdWatchHandler = defineHandler({
  param: {
    '~standard': type({
      vehicleId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'properties?': type(
        "'BATTERY_LEVEL' | 'RANGE' | 'IS_PLUGGED_IN' | 'IS_CHARGING' | 'IS_CHARGING_REASONS' | 'LOCATION'",
      ).describe('Array of vehicle properties to watch'),
    })['~standard'],
  },
  response: {
    '~standard':
      Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema['~standard'],
  },
})

export const putWebhooksFirehoseHandler = defineHandler({
  json: {
    '~standard': type({
      'secret?': type('string').describe(
        'A cryptographically secure secret, generated and provided by your client',
      ),
      'url?': type('string').describe(
        'The HTTPS url to which Enode should POST the event payload when a watched property changes',
      ),
    })['~standard'],
  },
})

export const postWebhooksFirehoseTestHandler = defineHandler({})
