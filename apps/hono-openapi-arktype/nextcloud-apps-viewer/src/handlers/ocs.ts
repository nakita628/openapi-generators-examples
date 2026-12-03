import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                ocs: type({
                  meta: OCSMetaSchema,
                  data: type({
                    key: 'string',
                    value: type(
                      type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    ).or('boolean'),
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
              type({ ocs: type({ meta: OCSMetaSchema, data: type({ message: 'string' }) }) }),
            ),
          },
        },
      },
      '401': {
        description: 'Current user is not logged in',
        content: {
          'application/json': {
            schema: resolver(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
          },
        },
      },
    },
  }),
  validator('param', type({ key: 'string' })),
  validator(
    'header',
    type({
      'ocs-apirequest': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  validator(
    'json',
    type({
      value: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('boolean')
        .describe('Its new value: a number for a setting with a range, true or false for a toggle'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
