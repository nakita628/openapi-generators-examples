import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  psd2registrations: z.array(Psd2RegistrationSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
      z.object({
        'id_psd2-registration': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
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
                z.object({
                  psd2registrationlogs: z.array(Psd2RegistrationLogSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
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
      z.object({
        id_psd2registration: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        min_date: z.iso.date().exactOptional(),
        max_date: z.iso.date().exactOptional(),
        expand: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
