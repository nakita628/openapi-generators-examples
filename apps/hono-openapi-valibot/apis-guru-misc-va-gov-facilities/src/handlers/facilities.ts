import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiErrorSchema,
  FacilitiesResponseSchema,
  FacilityReadResponseSchema,
  GenericErrorSchema,
  GeoFacilitiesResponseSchema,
  GeoFacilityReadResponseSchema,
} from '../components'

export const facilitiesHandler = new Hono()
  .get(
    '/facilities',
    describeRoute({
      description:
        'Query facilities by bounding box, latitude and longitude, state, visn, or zip code. Bounding box is specified as four `bbox[]` parameters, long1, lat1, long2, lat2. (Relative order is unimportant.)\n\nA query by latitude and longitude returns all facilities in the system, sorted by distance from that location.\n\nAll location queries support filtering by facility type, available services, and mobile status.\n\nOne can also retrieve facilities by ID using a comma-separated list like `?ids=id1,id2`. When requesting multiple facilities by ID, the API will return as many results as it can find matches for, omitting IDs where there is no match. It will not return an HTTP error code if it is unable to match a requested ID. Clients may supply IDs up to the limit their HTTP client enforces for URI path lengths. (Usually 2048 characters.)\n\nResults are paginated. JSON responses include pagination information in the standard JSON API "links" and "meta" elements. \n\n### Parameter combinations\nYou may optionally specify `page` and `per_page` with any query. You must specify one of the following parameter combinations: \n\n- `bbox[]`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `ids`\n\n- `lat` and `long`, with the option of any combination of `ids`, `type`, `services[]`, or `mobile`\n\n- `state`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n- `visn`\n\n- `zip`, with the option of any combination of `type`, `services[]`, or `mobile`\n\n Invalid combinations will return `400 Bad Request`.',
      operationId: 'getFacilitiesByLocation',
      responses: {
        '200': {
          content: {
            'application/geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'application/json': { schema: resolver(FacilitiesResponseSchema) },
            'application/vnd.geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Missing API token',
        },
        '403': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Invalid API token',
        },
        '406': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Query facilities by location or IDs, with optional filters',
      tags: ['facilities'],
    }),
    validator(
      'query',
      v.object({
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        zip: v.optional(v.string()),
        state: v.optional(v.string()),
        lat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        long: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        'bbox[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.length(4),
          ),
        ),
        visn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        type: v.optional(v.picklist(['health', 'cemetery', 'benefits', 'vet_center'])),
        'services[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        mobile: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '10',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/all',
    describeRoute({
      description:
        'Retrieve all available facilities in a single operation, formatted as either a GeoJSON FeatureCollection or as a CSV. Due to the complexity of the facility resource type, the CSV response contains a subset of available facility data - specifically it omits the available services, patient satisfaction, and patient wait time data.',
      operationId: 'getAllFacilities',
      responses: {
        '200': {
          content: {
            'application/geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'application/json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'application/vnd.geo+json': { schema: resolver(GeoFacilitiesResponseSchema) },
            'text/csv': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'id,name,station_id,latitude,longitude,facility_type,classification,website,physical_address_1,physical_address_2,physical_address_3,physical_city,physical_state,physical_zip,mailing_address_1,mailing_address_2,mailing_address_3,mailing_city,mailing_state,mailing_zip,phone_main,phone_fax,phone_mental_health_clinic,phone_pharmacy,phone_after_hours,phone_patient_advocate,phone_enrollment_coordinator,hours_monday,hours_tuesay,hours_wednesday,hours_thursday,hours_friday,hours_saturday,hours_sunday,mobile,active_status,visn\nvc_0101V,Boston Vet Center,0101V,42.3445959000001,-71.0361051099999,vet_center,,,7 Drydock Avenue,Suite 2070,,Boston,MA,2210,,,,,,,857-203-6461 x,,,,,,,800AM-700PM,800AM-800PM,800AM-700PM,800AM-800PM,800AM-600PM,-,-,,,\nvba_362b,Houston Regional Benefit Office at Frank Tejeda Outpatient Clinic,362b,29.51690196,-98.59601936,va_benefits_facility,Outbased,NULL,5788 Eckhert Road,,,San Antonio,TX,78240,,,,,,,210-699-5040,210-699-5079,,,,,,,,,,,,,,,\nvha_459GH,Saipan VA Clinic,459GH,15.216794,145.729385,va_health_facility,Other Outpatient Services (OOS),,Marina Heights Business Park - Garapan,Medical Associates of the Pacific,MH-II Building Suite 100 and 206,Saipan,MP,96950-9998,,,,,,,670-322-0035 x,670-322-0038 x,"",800-465-8387 x,800-214-1306 x,670-322-0035 x,808-433-7600 x,,,,,,,,false,A,21',
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '401': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Missing API token',
        },
        '403': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Invalid API token',
        },
        '406': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Bulk download information for all facilities',
      tags: ['facilities'],
    }),
    validator(
      'header',
      v.object({
        accept: v.picklist(['application/geo+json', 'application/vnd.geo+json', 'text/csv']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/facilities/:id',
    describeRoute({
      operationId: 'getFacilityById',
      responses: {
        '200': {
          content: {
            'application/geo+json': { schema: resolver(GeoFacilityReadResponseSchema) },
            'application/json': { schema: resolver(FacilityReadResponseSchema) },
            'application/vnd.geo+json': { schema: resolver(GeoFacilityReadResponseSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Bad request - invalid or missing query parameters',
        },
        '401': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Missing API token',
        },
        '403': {
          content: { 'application/json': { schema: resolver(GenericErrorSchema) } },
          description: 'Invalid API token',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Facility not found',
        },
        '406': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(ApiErrorSchema) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Retrieve a specific facility by ID',
      tags: ['facilities'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
