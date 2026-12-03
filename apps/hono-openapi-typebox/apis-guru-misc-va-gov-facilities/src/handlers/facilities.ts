import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorSchema,
  FacilitiesResponseSchema,
  FacilityReadResponseSchema,
  GenericErrorSchema,
  GeoFacilitiesResponseSchema,
  GeoFacilityReadResponseSchema,
} from '../components'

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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(GeoFacilitiesResponseSchema)),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(FacilitiesResponseSchema)) },
            'application/vnd.geo+json': {
              schema: resolver(toStandardSchemaV1(GeoFacilitiesResponseSchema)),
            },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Missing API token',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid API token',
        },
        '406': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Query facilities by location or IDs, with optional filters',
      tags: ['facilities'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Optional(Type.Array(Type.String())),
          zip: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
          lat: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          long: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'bbox[]': Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              { minItems: 4, maxItems: 4 },
            ),
          ),
          visn: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          type: Type.Optional(
            Type.Union([
              Type.Literal('health'),
              Type.Literal('cemetery'),
              Type.Literal('benefits'),
              Type.Literal('vet_center'),
            ]),
          ),
          'services[]': Type.Optional(Type.Array(Type.String())),
          mobile: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(GeoFacilitiesResponseSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(GeoFacilitiesResponseSchema)),
            },
            'application/vnd.geo+json': {
              schema: resolver(toStandardSchemaV1(GeoFacilitiesResponseSchema)),
            },
            'text/csv': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Missing API token',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid API token',
        },
        '406': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Bulk download information for all facilities',
      tags: ['facilities'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Union([
            Type.Literal('application/geo+json'),
            Type.Literal('application/vnd.geo+json'),
            Type.Literal('text/csv'),
          ]),
        }),
      ),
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
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(GeoFacilityReadResponseSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(FacilityReadResponseSchema)),
            },
            'application/vnd.geo+json': {
              schema: resolver(toStandardSchemaV1(GeoFacilityReadResponseSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Bad request - invalid or missing query parameters',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Missing API token',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'Invalid API token',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Facility not found',
        },
        '406': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'Requested format unacceptable',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) } },
          description: 'API rate limit exceeded',
        },
      },
      security: [{ apikey: [] }],
      summary: 'Retrieve a specific facility by ID',
      tags: ['facilities'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
