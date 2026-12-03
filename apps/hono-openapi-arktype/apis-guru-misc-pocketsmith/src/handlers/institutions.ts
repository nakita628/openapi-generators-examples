import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccountSchema,
  InstitutionSchema,
  _403Response,
  _404Response,
  _422Response,
} from '../components'

export const institutionsHandler = new Hono()
  .get(
    '/institutions/:id',
    describeRoute({
      description: 'Gets an institution by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstitutionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'Get institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/institutions/:id',
    describeRoute({
      description: 'Updates the title and currency code for an institution.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InstitutionSchema) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Update institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'currency_code?': type('string').describe('A new currency code for the institution.'),
        'title?': type('string').describe('A new title for the institution.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/institutions/:id',
    describeRoute({
      description:
        'Deletes an institution and all data within. Alternatively, another institution can be provided to merge the data into to avoid losing it.',
      responses: {
        '204': { description: 'Success' },
        '403': _403Response,
        '404': _404Response,
        '422': _422Response,
      },
      summary: 'Delete institution',
      tags: ['Institutions'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'merge_into_institution_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:id/accounts',
    describeRoute({
      description: 'Lists accounts belonging to an institution by its ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(AccountSchema).array()) } },
          description: 'Success',
        },
        '403': _403Response,
        '404': _404Response,
      },
      summary: 'List accounts in institution',
      tags: ['Accounts'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
