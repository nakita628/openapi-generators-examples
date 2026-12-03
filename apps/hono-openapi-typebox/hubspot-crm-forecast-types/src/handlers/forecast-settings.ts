import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ForecastTypeSettingPublicResponseSchema, ErrorResponse } from '../components'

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

export const forecastSettingsHandler = new Hono()
  .get(
    '/forecast-settings/2026-09/forecast-types',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve forecast types',
      description:
        'Returns all forecast types configured for the portal. Forecast types define which properties are used to calculate forecasts. This endpoint is useful for retrieving the different forecast configurations available in your HubSpot account, allowing you to understand how forecasts are generated based on various properties.',
      operationId:
        'get-/forecast-settings/2026-09/forecast-types_/forecast-settings/2026-09-beta/forecast-types',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema)),
              example: null,
            },
          },
        },
        '401': { description: 'Unauthorized - missing or invalid authentication', content: {} },
        '403': { description: 'Forbidden - insufficient permissions', content: {} },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.schemas.forecasts.read'] },
        { oauth2: ['crm.objects.forecasts.read'] },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/forecast-settings/2026-09/forecast-types/:forecastTypeId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve a forecast type',
      description:
        'Retrieve a specific forecast type by its ID from the HubSpot account. This endpoint is useful for accessing detailed information about a particular forecast type, which defines the properties used in forecasting calculations.',
      operationId:
        'get-/forecast-settings/2026-09/forecast-types/{forecastTypeId}_/forecast-settings/2026-09-beta/forecast-types/{forecastTypeId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ForecastTypeSettingPublicResponseSchema)),
              example: null,
            },
          },
        },
        '401': { description: 'Unauthorized - missing or invalid authentication', content: {} },
        '403': { description: 'Forbidden - insufficient permissions', content: {} },
        '404': { description: 'Forecast type not found', content: {} },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['crm.schemas.forecasts.read'] },
        { oauth2: ['crm.objects.forecasts.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          forecastTypeId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
