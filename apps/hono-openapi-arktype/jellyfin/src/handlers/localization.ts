import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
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
      tags: ['Localization'],
      summary: 'Gets known countries.',
      operationId: 'GetCountries',
      responses: {
        '200': {
          description: 'Known countries returned.',
          content: {
            'application/json': { schema: resolver(type(CountryInfoSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(CountryInfoSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(CountryInfoSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Localization/Cultures',
    describeRoute({
      tags: ['Localization'],
      summary: 'Gets known cultures.',
      operationId: 'GetCultures',
      responses: {
        '200': {
          description: 'Known cultures returned.',
          content: {
            'application/json': { schema: resolver(type(CultureDtoSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(CultureDtoSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(CultureDtoSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Localization/Options',
    describeRoute({
      tags: ['Localization'],
      summary: 'Gets localization options.',
      operationId: 'GetLocalizationOptions',
      responses: {
        '200': {
          description: 'Localization options returned.',
          content: {
            'application/json': { schema: resolver(type(LocalizationOptionSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(LocalizationOptionSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(LocalizationOptionSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Localization/ParentalRatings',
    describeRoute({
      tags: ['Localization'],
      summary: 'Gets known parental ratings.',
      operationId: 'GetParentalRatings',
      responses: {
        '200': {
          description: 'Known parental ratings returned.',
          content: {
            'application/json': { schema: resolver(type(ParentalRatingSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(ParentalRatingSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(ParentalRatingSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['FirstTimeSetupOrDefault', 'DefaultAuthorization'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
