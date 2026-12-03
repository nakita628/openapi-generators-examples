import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApiErrorSchema, GenericErrorSchema, NearbyResponseSchema } from '../components'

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

export const nearbyHandler = new Hono().get(
  '/nearby',
  describeRoute({
    description:
      'Retrieve all VA health facilities that are located within a specified drive time from a specified location based on address (`street_address`, `city`, `state`, and `zip`) or coordinates (`lat` and `lng`). Optional filter parameters include `drive_time` and `services[]`. \n\nResults of this operation are paginated. Responses include pagination information in the standard JSON API "links" and "meta" elements. \n\nThe "attributes" element has information about the drive-time band that contains the requested location for each facility in the response. The values of `min_time` and `max_time` are in minutes. For example, a facility returned with a matched `min_time` of 10 and `max_time` of 20 is a 10 to 20 minute drive from the requested location.\n\nTo retrieve full details for nearby facilities, see the documentation for `/facilities?ids`.',
    operationId: 'getNearbyFacilities',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NearbyResponseSchema)) },
        },
        description: 'Success',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GenericErrorSchema)) },
        },
        description: 'Missing Required Or Ambiguous Parameters',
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
    summary:
      'Retrieve all VA health facilities reachable by driving within the specified time period',
    tags: ['facilities'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        street_address: Type.Optional(Type.String()),
        city: Type.Optional(Type.String()),
        state: Type.Optional(Type.String()),
        zip: Type.Optional(Type.String({ description: '##### or #####-####' })),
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
        lng: Type.Optional(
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
        drive_time: Type.Optional(
          Type.Union(
            [
              Type.Literal(10),
              Type.Literal(20),
              Type.Literal(30),
              Type.Literal(40),
              Type.Literal(50),
              Type.Literal(60),
              Type.Literal(70),
              Type.Literal(80),
              Type.Literal(90),
            ],
            { default: 90 },
          ),
        ),
        'services[]': Type.Optional(Type.Array(Type.String())),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
