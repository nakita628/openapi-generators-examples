import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CountryInfoSchema,
  CultureDtoSchema,
  LocalizationOptionSchema,
  ParentalRatingSchema,
} from '../components'

export const localizationHandler = new Hono()
  .get(
    '/Localization/Countries',
    describeRoute({
      operationId: 'GetCountries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CountryInfoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CountryInfoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CountryInfoSchema))),
            },
          },
          description: 'Known countries returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets known countries.',
      tags: ['Localization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Localization/Cultures',
    describeRoute({
      operationId: 'GetCultures',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CultureDtoSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CultureDtoSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CultureDtoSchema))),
            },
          },
          description: 'Known cultures returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets known cultures.',
      tags: ['Localization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Localization/Options',
    describeRoute({
      operationId: 'GetLocalizationOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LocalizationOptionSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LocalizationOptionSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LocalizationOptionSchema))),
            },
          },
          description: 'Localization options returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets localization options.',
      tags: ['Localization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Localization/ParentalRatings',
    describeRoute({
      operationId: 'GetParentalRatings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ParentalRatingSchema))),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ParentalRatingSchema))),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ParentalRatingSchema))),
            },
          },
          description: 'Known parental ratings returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets known parental ratings.',
      tags: ['Localization'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
