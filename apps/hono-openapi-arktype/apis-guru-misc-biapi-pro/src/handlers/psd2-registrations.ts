import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { Psd2RegistrationSchema, Psd2RegistrationLogSchema } from '../components'

export const psd2RegistrationsHandler = new Hono()
  .get(
    '/psd2-registrations',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  psd2registrations: type(Psd2RegistrationSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'psd2registrations',
        },
      },
      summary: 'Get details on all psd2 registrations',
      tags: ['Banks'],
    }),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/psd2-registrations/:id_psd2-registration',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(Psd2RegistrationSchema) } },
          description: 'Successful GET on Psd2Registration resource',
        },
      },
      summary: 'Get details for a given psd2 registration',
      tags: ['Banks'],
    }),
    validator(
      'param',
      type({
        'id_psd2-registration': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'expand?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/psd2-registrations/:id_psd2registration/logs',
    describeRoute({
      description:
        'Get logs of psd2 registration. By default, it selects logs for the last month. You can use "min_date" and "max_date" to change boundary dates.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  psd2registrationlogs: type(Psd2RegistrationLogSchema).array(),
                  'total?': type('number').describe('total number of results'),
                }),
              ),
            },
          },
          description: 'psd2registrationlogs',
        },
      },
      summary: 'Get psd2 registration logs.',
      tags: ['Banks'],
    }),
    validator(
      'param',
      type({
        id_psd2registration: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'expand?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
