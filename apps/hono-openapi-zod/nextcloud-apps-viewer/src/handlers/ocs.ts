import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

export const ocsHandler = new Hono().put(
  '/ocs/v2.php/apps/viewer/api/v1/config/:key',
  describeRoute({
    operationId: 'config-set-config',
    summary: "Set one of the user's viewer settings",
    tags: ['config'],
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Setting saved',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                ocs: z.object({
                  meta: OCSMetaSchema,
                  data: z.object({
                    key: z.string(),
                    value: z.xor([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                      z.boolean(),
                    ]),
                  }),
                }),
              }),
            ),
          },
        },
      },
      '400': {
        description: 'Unknown setting, or a value it does not accept',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
              }),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
          },
        },
      },
    },
  }),
  validator('param', z.object({ key: z.string() })),
  validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
  validator(
    'json',
    z.object({
      value: z
        .xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.boolean(),
        ])
        .meta({
          description:
            'Its new value: a number for a setting with a range, true or false for a toggle',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
