import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  query: z.object({
    'field[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['chargeState', 'location'])),
      )
      .exactOptional(),
  }),
  response: z.array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema),
})

export const getChargersChargerIdHandler = defineHandler({
  param: z.object({ chargerId: z.string().min(1) }),
  response: z.object({
    chargeState: z
      .object({
        chargeRate: z
          .number()
          .min(0)
          .meta({
            description:
              'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
            examples: [40.1],
          })
          .exactOptional(),
        isCharging: z
          .boolean()
          .meta({ description: 'Current charging status', examples: [false] })
          .exactOptional(),
        isPluggedIn: z
          .boolean()
          .meta({
            description:
              'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
            examples: [true],
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Charger ID' }).exactOptional(),
    information: z
      .object({
        brand: z
          .string()
          .meta({ description: 'Charger brand', examples: ['Easee'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Charger ID', examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Charger model', examples: ['Home'] })
          .exactOptional(),
        year: z
          .int()
          .meta({ description: 'Charger production year', examples: [2020] })
          .exactOptional(),
      })
      .meta({ description: 'Descriptive information about the Charger' })
      .exactOptional(),
    isReachable: z
      .boolean()
      .meta({ description: 'Is the charger currently reachable?' })
      .exactOptional(),
    lastSeen: z.iso
      .date()
      .meta({ description: 'The last time the charger was successfully communicated with' })
      .exactOptional(),
  }),
})

export const postChargersChargerIdChargingHandler = defineHandler({
  param: z.object({ chargerId: z.string().min(1) }),
  json: z.object({
    action: z
      .enum(['START', 'STOP'])
      .meta({ description: 'Charging action to perform', examples: ['START'] }),
  }),
})

export const getChargingLocationsHandler = defineHandler({
  response: z.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
})

export const postChargingLocationsHandler = defineHandler({
  json: z.object({
    id: z
      .uuid()
      .meta({
        description: 'Charging Location ID',
        examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
        readOnly: true,
      }),
    latitude: z
      .number()
      .meta({ description: 'Latitude in degrees', examples: [59.911491] })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'Longitude in degrees', examples: [10.757933] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'User-supplied name for the Charging Location', examples: ['Home'] })
      .exactOptional(),
  }),
  response: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
})

export const getChargingLocationsChargingLocationIdHandler = defineHandler({
  param: z.object({ chargingLocationId: z.string() }),
  response: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
})

export const putChargingLocationsChargingLocationIdHandler = defineHandler({
  param: z.object({ chargingLocationId: z.string() }),
  json: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
  response: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
})

export const deleteChargingLocationsChargingLocationIdHandler = defineHandler({
  param: z.object({ chargingLocationId: z.string() }),
})

export const getHealthReadyHandler = defineHandler({})

export const getHealthVendorsHandler = defineHandler({
  response: z
    .array(
      z
        .object({
          displayName: z
            .string()
            .meta({ description: 'Displayable name of the Vendor', examples: ['Tesla'] })
            .exactOptional(),
          status: z
            .enum(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE'])
            .meta({ description: 'Ready-state of the Vendor', examples: ['READY'] })
            .exactOptional(),
          vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
        })
        .meta({ description: 'Vendor status and metadata' }),
    )
    .meta({
      examples: [
        [
          { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
          { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
          { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
        ],
      ],
    }),
})

export const getMeHandler = defineHandler({
  response: z.object({
    id: z
      .string()
      .min(1)
      .meta({ examples: ['123456789-ABc'] })
      .exactOptional(),
    linkedVendors: z
      .array(
        z.object({
          isValid: z
            .boolean()
            .meta({
              description:
                'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
            })
            .exactOptional(),
          vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const deleteMeVendorsVendorHandler = defineHandler({
  param: z.object({
    vendor: z
      .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
      .meta({ description: 'Vendor ID', examples: ['TESLA'] }),
  }),
})

export const getStatisticsChargingHandler = defineHandler({
  query: z.object({
    resolution: z.enum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']).default('DAY').exactOptional(),
    startDate: z.iso.date(),
    endDate: z.iso.date().exactOptional(),
    vehicleId: z.string().min(1).exactOptional(),
    chargingLocationId: z.string().exactOptional(),
  }),
  response: z
    .array(
      z.object({
        costSum: z.number().meta({ description: 'Total cost in <CURRENCY>', examples: [3.14] }),
        date: z.iso
          .date()
          .meta({ description: 'The start date of this sample within the timeseries' }),
        kw: z
          .object({
            max: z.number().meta({ examples: [78] }),
            mean: z.number().meta({ examples: [61] }),
            min: z.number().meta({ examples: [0] }),
          })
          .meta({ description: 'Aggregate statistics for charge rate in kW' }),
        kwhSum: z.number().meta({ description: 'Total power consumption in kWh', examples: [120] }),
        price: z
          .object({
            max: z.number().meta({ examples: [78] }),
            mean: z.number().meta({ examples: [61] }),
            min: z.number().meta({ examples: [0] }),
          })
          .meta({ description: 'Aggregate statistics for power price (<CURRENCY> per kWh)' }),
      }),
    )
    .meta({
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
})

export const deleteUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.string().min(1) }),
})

export const deleteUsersUserIdAuthorizationHandler = defineHandler({
  param: z.object({ userId: z.string().min(1) }),
})

export const postUsersUserIdLinkHandler = defineHandler({
  param: z.object({ userId: z.string().min(1) }),
  json: z.object({
    forceLanguage: z
      .string()
      .meta({
        description:
          "BCP47 language code - Force the Link UI to prefer the specified language. If omitted, the UI will default to the user's browser default language.",
        examples: ['nb-NO'],
      })
      .exactOptional(),
    linkMultiple: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Allow multiple car vendors to be linked during a single Link session. Automatically disabled if `vendor` is set.',
      })
      .exactOptional(),
    userImage: z
      .string()
      .meta({
        description:
          'Full URL to an image that the user would recognize as being their own. This URL is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.',
        examples: ['https://cdn.website.example/user/x/profile.jpg'],
      })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description:
          "The User's first name, full name, or other identifier that the user would recognize as being their own. This name is only stored for the duration of the Link session, and is displayed to the user to reduce the effectiveness of phishing attacks.",
        examples: ['Ola'],
      })
      .exactOptional(),
    vendor: z
      .enum(['TESLA', 'BMW', 'AUDI', 'VOLKSWAGEN', 'HYUNDAI', 'PEUGEOT', 'NISSAN'])
      .meta({
        description:
          'Automatically skip to the credential input screen for this vendor, skipping the Vendor selection menu.',
        examples: ['TESLA'],
      })
      .exactOptional(),
  }),
  response: z.object({
    linkState: z
      .string()
      .meta({ examples: ['ZjE2MzMxMGFiYmU4MzcxOTU1ZmRjMTU5NGU2ZmE4YTU3NjViMzIwY2YzNG'] })
      .exactOptional(),
  }),
})

export const getVehiclesHandler = defineHandler({
  query: z.object({
    'field[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.lazy(() => Paths1vehicles1VehicleIdGetParameters1)),
      )
      .exactOptional(),
  }),
  response: z.array(Paths1vehicles1VehicleIdGetResponses200ContentApplication1jsonSchema),
})

export const getVehiclesVehicleIdHandler = defineHandler({
  param: z.object({ vehicleId: z.string().min(1) }),
  query: z.object({
    'field[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum(['smartChargingPolicy', 'chargeState', 'location', 'information', 'odometer']),
        ),
      )
      .exactOptional(),
  }),
  response: z.object({
    chargeState:
      Paths1vehicles1VehicleId1chargeStateGetResponses200ContentApplication1jsonSchema.exactOptional(),
    chargingLocationId: z
      .string()
      .meta({
        description: 'Id of the charging location the vehicle is currently positioned at (if any)',
        examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
      }),
    id: z.string().meta({ description: 'Vehicle ID' }),
    information:
      Paths1vehicles1VehicleId1informationGetResponses200ContentApplication1jsonSchema.exactOptional(),
    isReachable: z.boolean().meta({ description: 'Is the vehicle currently reachable?' }),
    lastSeen: z.iso
      .date()
      .meta({ description: 'The last time vehicle was successfully communicated with' }),
    location:
      Paths1vehicles1VehicleId1locationGetResponses200ContentApplication1jsonSchema.exactOptional(),
    odometer:
      Paths1vehicles1VehicleId1odometerGetResponses200ContentApplication1jsonSchema.exactOptional(),
    smartChargingPolicy:
      Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema.exactOptional(),
  }),
})

export const getVehiclesVehicleIdChargeStateHandler = defineHandler({
  response: z.object({
    batteryCapacity: z
      .number()
      .min(0)
      .meta({
        description:
          "Vehicle's maximum physical battery capacity in kWh. This number slowly decreases/degrades over time.",
        examples: [73.21],
      })
      .exactOptional(),
    batteryLevel: z
      .number()
      .min(0)
      .max(100)
      .meta({ description: 'Remaining battery in percent', examples: ['38'] })
      .exactOptional(),
    chargeLimit: z
      .number()
      .min(0)
      .max(100)
      .meta({ description: 'Charge limit, as a percent of `batteryCapacity`.', examples: [80] })
      .exactOptional(),
    chargeRate: z
      .number()
      .min(0)
      .meta({
        description:
          'The current charge rate in kW.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        examples: [40.1],
      })
      .exactOptional(),
    chargeTimeRemaining: z
      .number()
      .meta({
        description:
          'Estimated time until the current charging intent is completed, in minutes.\n\nThis property is only available when the vehicle is charging, and is `null` any other time.',
        examples: [319],
      })
      .exactOptional(),
    isCharging: z
      .boolean()
      .meta({ description: 'Current charging status of the vehicle', examples: [false] })
      .exactOptional(),
    isChargingReasons: z
      .array(z.union([z.strictObject({ override: z.literal(true) }), z.literal('DEFAULT')]))
      .meta({
        description:
          'Array of string constants that explain why the car is or is not charging. May contain multiple values.\n\n**Any:**\n- DEFAULT - the car is not being controlled by Enode\n\n**Not Charging:**\n- NOT_PLUGGED_IN - because the car is not plugged into a charger\n- FULLY_CHARGED - because the car is fully charged\n- MANUALLY_STOPPED - because the car has been manually commanded to stop charging\n- SMART_CHARGING_DELAY - because Smart Charging has identified an opportunity to delay charging until prices are lower\n\n**Charging:**\n- MANUALLY_STARTED - because the car has been manually commanded to start charging\n- SMART_CHARGING_ACTIVE - because Smart Charging has identified that this is an optimal time to charge\n- SMART_CHARGING_DEADLINE - because, regardless of price, charging must be active to meet the configured deadline',
        examples: [['SMART_CHARGING_DELAY']],
      })
      .exactOptional(),
    isPluggedIn: z
      .boolean()
      .meta({
        description:
          'Indicates whether the vehicle is connected to a charging box (regardless of whether it is actually charging)',
        examples: [true],
      })
      .exactOptional(),
    range: z
      .number()
      .min(0)
      .meta({ description: 'Estimated remaining kilometers', examples: ['127.5'] })
      .exactOptional(),
  }),
})

export const postVehiclesVehicleIdChargingHandler = defineHandler({})

export const getVehiclesVehicleIdInformationHandler = defineHandler({
  response: z
    .object({
      brand: z
        .string()
        .meta({ description: 'Vehicle brand', examples: ['Tesla'] })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Vehicle ID', examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] })
        .exactOptional(),
      model: z
        .string()
        .meta({ description: 'Vehicle model', examples: ['Model S P85'] })
        .exactOptional(),
      year: z
        .int()
        .meta({ description: 'Vehicle production year', examples: [2020] })
        .exactOptional(),
    })
    .meta({ description: 'Descriptive information about the Vehicle' }),
})

export const getVehiclesVehicleIdLocationHandler = defineHandler({
  response: z
    .object({
      lastUpdated: z.iso
        .date()
        .meta({
          description: 'ISO8601 UTC timestamp of last received location',
          examples: ['2020-04-07T17:04:26Z'],
        })
        .exactOptional(),
      latitude: z
        .number()
        .meta({ description: 'Latitude in degrees', examples: [59.911491] })
        .exactOptional(),
      longitude: z
        .number()
        .meta({ description: 'Longitude in degrees', examples: [10.757933] })
        .exactOptional(),
    })
    .meta({ description: "Vehicle's GPS coordinates with timestamp" }),
})

export const getVehiclesVehicleIdOdometerHandler = defineHandler({
  response: z
    .object({
      distance: z
        .number()
        .meta({ description: 'Odometer in kilometers', examples: [24650] })
        .exactOptional(),
      lastUpdated: z.iso
        .date()
        .meta({
          description: 'ISO8601 UTC timestamp of last received odometer update',
          examples: ['2020-01-07T16:21:76Z'],
        })
        .exactOptional(),
    })
    .meta({ description: "Vehicle's odometer with timestamp" }),
})

export const getVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  response: Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
})

export const putVehiclesVehicleIdSmartChargingPolicyHandler = defineHandler({
  param: z.object({ vehicleId: z.string().min(1) }),
  json: z.object({
    deadline: z
      .string()
      .regex(/\d{2}:\d{2}/)
      .meta({
        description:
          'The deadline for fully charging the vehicle. Smart charging does not work without setting a deadline. The deadline is expressed as a time on a 24h clock in UTC',
        examples: ['08:00'],
      })
      .exactOptional(),
    isEnabled: z
      .boolean()
      .meta({
        description:
          "When enabled, this vehicle's charging status may be controlled by Smart Charging.",
        examples: [true],
      })
      .exactOptional(),
  }),
  response: Paths1vehicles1VehicleId1smartChargingPolicyPutRequestBodyContentApplication1jsonSchema,
})

export const postVehiclesVehicleIdWatchHandler = defineHandler({
  param: z.object({ vehicleId: z.string().min(1) }),
  json: z.object({
    properties: z
      .enum([
        'BATTERY_LEVEL',
        'RANGE',
        'IS_PLUGGED_IN',
        'IS_CHARGING',
        'IS_CHARGING_REASONS',
        'LOCATION',
      ])
      .meta({
        description: 'Array of vehicle properties to watch',
        examples: [['LOCATION', 'BATTERY_LEVEL']],
      })
      .exactOptional(),
  }),
  response: Paths1vehicles1VehicleId1watchPostRequestBodyContentApplication1jsonSchema,
})

export const putWebhooksFirehoseHandler = defineHandler({
  json: z.object({
    secret: z
      .string()
      .meta({
        description: 'A cryptographically secure secret, generated and provided by your client',
        examples: ['0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'The HTTPS url to which Enode should POST the event payload when a watched property changes',
        examples: ['https://brainpower.co/enode-webhooks/firehose'],
      })
      .exactOptional(),
  }),
})

export const postWebhooksFirehoseTestHandler = defineHandler({})
