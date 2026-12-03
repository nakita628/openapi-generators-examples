import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'field[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['chargeState', 'location']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema),
  ),
})

export const getChargersChargerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chargerId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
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
            Schema.String.annotate({ description: 'Charger brand', jsonSchemaExamples: ['Easee'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Charger ID',
              jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Charger model', jsonSchemaExamples: ['Home'] }),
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
        Schema.Boolean.annotate({ description: 'Is the charger currently reachable?' }),
      ),
      lastSeen: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The last time the charger was successfully communicated with' }),
      ),
    }),
  ),
})

export const postChargersChargerIdChargingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      chargerId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals(['START', 'STOP']).annotate({
        description: 'Charging action to perform',
        jsonSchemaExamples: ['START'],
      }),
    }),
  ),
})

export const getChargingLocationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
  ),
})

export const postChargingLocationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'Charging Location ID',
        jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
        readOnly: true,
      }),
      latitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Latitude in degrees',
          jsonSchemaExamples: [59.911491],
        }),
      ),
      longitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Longitude in degrees',
          jsonSchemaExamples: [10.757933],
        }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'User-supplied name for the Charging Location',
          jsonSchemaExamples: ['Home'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
  ),
})

export const getChargingLocationsChargingLocationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
  ),
})

export const putChargingLocationsChargingLocationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
  ),
  response: Schema.toStandardSchemaV1(
    Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
  ),
})

export const deleteChargingLocationsChargingLocationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })),
})

export const getHealthReadyHandler = defineHandler({})

export const getHealthVendorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        displayName: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Displayable name of the Vendor',
            jsonSchemaExamples: ['Tesla'],
          }),
        ),
        status: Schema.optionalKey(
          Schema.Literals(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE']).annotate({
            description: 'Ready-state of the Vendor',
            jsonSchemaExamples: ['READY'],
          }),
        ),
        vendor: Schema.optionalKey(Paths1me1vendors1VendorDeleteParameters0Schema),
      }).annotate({ description: 'Vendor status and metadata' }),
    ).annotate({
      jsonSchemaExamples: [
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['123456789-ABc'] }),
      ),
      linkedVendors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            isValid: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
              }),
            ),
            vendor: Schema.optionalKey(Paths1me1vendors1VendorDeleteParameters0Schema),
          }),
        ),
      ),
    }),
  ),
})

export const deleteMeVendorsVendorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vendor: Schema.Literals([
        'TESLA',
        'BMW',
        'AUDI',
        'VOLKSWAGEN',
        'HYUNDAI',
        'PEUGEOT',
        'NISSAN',
      ]).annotate({ description: 'Vendor ID', jsonSchemaExamples: ['TESLA'] }),
    }),
  ),
})

export const getStatisticsChargingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resolution: Schema.Literals(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('DAY')),
      ),
      startDate: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      vehicleId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      chargingLocationId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        costSum: Schema.Number.annotate({
          description: 'Total cost in <CURRENCY>',
          jsonSchemaExamples: [3.14],
        }),
        date: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The start date of this sample within the timeseries' }),
        kw: Schema.Struct({
          max: Schema.Number.annotate({ jsonSchemaExamples: [78] }),
          mean: Schema.Number.annotate({ jsonSchemaExamples: [61] }),
          min: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
        }).annotate({ description: 'Aggregate statistics for charge rate in kW' }),
        kwhSum: Schema.Number.annotate({
          description: 'Total power consumption in kWh',
          jsonSchemaExamples: [120],
        }),
        price: Schema.Struct({
          max: Schema.Number.annotate({ jsonSchemaExamples: [78] }),
          mean: Schema.Number.annotate({ jsonSchemaExamples: [61] }),
          min: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
        }).annotate({ description: 'Aggregate statistics for power price (<CURRENCY> per kWh)' }),
      }),
    ).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
})

export const deleteUsersUserIdAuthorizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
})

export const postUsersUserIdLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      userId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceLanguage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
          jsonSchemaExamples: ['nb-NO'],
        }),
      ),
      linkMultiple: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
        {
          description:
            'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
        },
      ),
      userImage: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
          jsonSchemaExamples: ['https://cdn.website.example/user/x/profile.jpg'],
        }),
      ),
      userName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
          jsonSchemaExamples: ['Ola'],
        }),
      ),
      vendor: Schema.optionalKey(
        Schema.Literals([
          'TESLA',
          'BMW',
          'AUDI',
          'VOLKSWAGEN',
          'HYUNDAI',
          'PEUGEOT',
          'NISSAN',
        ]).annotate({
          description:
            'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
          jsonSchemaExamples: ['TESLA'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      linkState: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG'],
        }),
      ),
    }),
  ),
})

export const getVehiclesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'field[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.suspend(() => Paths1vehicles1VehicleIdGetParameters1)),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema),
  ),
})

export const getVehiclesVehicleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vehicleId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'field[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'smartChargingPolicy',
                'chargeState',
                'location',
                'information',
                'odometer',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      chargeState: Schema.optionalKey(
        Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema,
      ),
      chargingLocationId: Schema.String.annotate({
        description: 'Id of the charging location the vehicle is currently positioned at (if any)',
        jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
      }),
      id: Schema.String.annotate({ description: 'Vehicle ID' }),
      information: Schema.optionalKey(
        Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema,
      ),
      isReachable: Schema.Boolean.annotate({ description: 'Is the vehicle currently reachable?' }),
      lastSeen: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ description: 'The last time vehicle was successfully communicated with' }),
      location: Schema.optionalKey(
        Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema,
      ),
      odometer: Schema.optionalKey(
        Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema,
      ),
      smartChargingPolicy: Schema.optionalKey(
        Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
      ),
    }),
  ),
})

export const getVehiclesVehicleIdChargeStateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      batteryCapacity: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
          jsonSchemaExamples: [73.21],
        }),
      ),
      batteryLevel: Schema.optionalKey(
        Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({ description: 'Remaining battery in percent', jsonSchemaExamples: ['38'] }),
      ),
      chargeLimit: Schema.optionalKey(
        Schema.Number.check(
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({
          description: 'Charge limit, as a percent of `batteryCapacity`.',
          jsonSchemaExamples: [80],
        }),
      ),
      chargeRate: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
          jsonSchemaExamples: [40.1],
        }),
      ),
      chargeTimeRemaining: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
          jsonSchemaExamples: [319],
        }),
      ),
      isCharging: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Current charging status of the vehicle',
          jsonSchemaExamples: [false],
        }),
      ),
      isChargingReasons: Schema.optionalKey(
        Schema.Array(
          Schema.declare(
            (input: unknown): input is { override: true } | 'DEFAULT' =>
              (typeof input === 'object' &&
                input !== null &&
                !Array.isArray(input) &&
                Object.keys(input).length === 1 &&
                Object.hasOwn(input, 'override') &&
                Reflect.get(input, 'override') === true) ||
              input === 'DEFAULT',
          ),
        ).annotate({
          description:
            'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
          jsonSchemaExamples: [['SMART_CHARGING_DELAY']],
        }),
      ),
      isPluggedIn: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
          jsonSchemaExamples: [true],
        }),
      ),
      range: Schema.optionalKey(
        Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'Estimated remaining kilometers',
          jsonSchemaExamples: ['127.5'],
        }),
      ),
    }),
  ),
})

export const postVehiclesVehicleIdChargingHandler = defineHandler({})

export const getVehiclesVehicleIdInformationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      brand: Schema.optionalKey(
        Schema.String.annotate({ description: 'Vehicle brand', jsonSchemaExamples: ['Tesla'] }),
      ),
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Vehicle ID',
          jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
        }),
      ),
      model: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Vehicle model',
          jsonSchemaExamples: ['Model S P85'],
        }),
      ),
      year: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Vehicle production year',
          jsonSchemaExamples: [2020],
        }),
      ),
    }).annotate({ description: 'Descriptive information about the Vehicle' }),
  ),
})

export const getVehiclesVehicleIdLocationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      lastUpdated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'ISO8601 UTC timestamp of last received location',
          jsonSchemaExamples: ['2020-04-07T17:04:26Z'],
        }),
      ),
      latitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Latitude in degrees',
          jsonSchemaExamples: [59.911491],
        }),
      ),
      longitude: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Longitude in degrees',
          jsonSchemaExamples: [10.757933],
        }),
      ),
    }).annotate({ description: "Vehicle's GPS coordinates with timestamp" }),
  ),
})

export const getVehiclesVehicleIdOdometerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      distance: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Odometer in kilometers',
          jsonSchemaExamples: [24650],
        }),
      ),
      lastUpdated: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'ISO8601 UTC timestamp of last received odometer update',
          jsonSchemaExamples: ['2020-01-07T16:21:76Z'],
        }),
      ),
    }).annotate({ description: "Vehicle's odometer with timestamp" }),
  ),
})

export const getVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
  ),
})

export const putVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vehicleId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      deadline: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/\d{2}:\d{2}/)).annotate({
          description:
            'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
          jsonSchemaExamples: ['08:00'],
        }),
      ),
      isEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
  ),
})

export const postVehiclesVehicleIdWatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      vehicleId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      properties: Schema.optionalKey(
        Schema.Literals([
          'BATTERY_LEVEL',
          'RANGE',
          'IS_PLUGGED_IN',
          'IS_CHARGING',
          'IS_CHARGING_REASONS',
          'LOCATION',
        ]).annotate({
          description: 'Array of vehicle properties to watch',
          jsonSchemaExamples: [['LOCATION', 'BATTERY_LEVEL']],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema,
  ),
})

export const putWebhooksFirehoseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      secret: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A cryptographically secure secret, generated and provided by your client',
          jsonSchemaExamples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
        }),
      ),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The HTTPS url to which Enode should POST the event payload when a watched property changes',
          jsonSchemaExamples: ['https://brainpower.co/enode-webhooks/firehose'],
        }),
      ),
    }),
  ),
})

export const postWebhooksFirehoseTestHandler = defineHandler({})
