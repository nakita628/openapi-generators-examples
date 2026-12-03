import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ocs: v.object({
                  meta: OCSMetaSchema,
                  data: v.object({
                    key: v.string(),
                    value: v.union([
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.boolean(),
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
              v.object({
                ocs: v.object({ meta: OCSMetaSchema, data: v.object({ message: v.string() }) }),
              }),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
          },
        },
      },
    },
  }),
  validator('param', v.object({ key: v.string() })),
  validator(
    'header',
    v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
  ),
  validator(
    'json',
    v.object({
      value: v.pipe(
        v.union([
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.boolean(),
        ]),
        v.description(
          'Its new value: a number for a setting with a range, true or false for a toggle',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
