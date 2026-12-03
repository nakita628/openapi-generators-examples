import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(CountryInfoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(CountryInfoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(CountryInfoSchema)),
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
            'application/json': { schema: resolver(z.array(CultureDtoSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(CultureDtoSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(CultureDtoSchema)),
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
            'application/json': { schema: resolver(z.array(LocalizationOptionSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(LocalizationOptionSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(LocalizationOptionSchema)),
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
            'application/json': { schema: resolver(z.array(ParentalRatingSchema)) },
            'application/json; profile="CamelCase"': {
              schema: resolver(z.array(ParentalRatingSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(z.array(ParentalRatingSchema)),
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
