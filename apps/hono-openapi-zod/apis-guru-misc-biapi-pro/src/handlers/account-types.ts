import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AccountTypeSchema } from '../components'

export const accountTypesHandler = new Hono()
  .get(
    '/account_types',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  accounttypes: z.array(AccountTypeSchema),
                  total: z
                    .number()
                    .meta({ description: 'total number of results' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'accounttypes',
        },
      },
      summary: 'Get account types',
      tags: ['Banks'],
    }),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_types/:id_account_type',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountTypeSchema) } },
          description: 'Successful GET on AccountType resource',
        },
      },
      summary: 'Get an account type',
      tags: ['Banks'],
    }),
    validator(
      'param',
      z.object({
        id_account_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ expand: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
