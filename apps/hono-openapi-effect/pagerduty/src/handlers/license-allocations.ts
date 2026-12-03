import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UserReferenceSchema,
  PaginationSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const licenseAllocationsHandler = new Hono().get(
  '/license_allocations',
  describeRoute({
    tags: ['Licenses'],
    operationId: 'listLicenseAllocations',
    description:
      'List the Licenses allocated to Users within your Account\n\nScoped OAuth requires: `licenses.read`\n',
    summary: 'List License Allocations',
    responses: {
      '200': {
        description: 'License allocations to Users within your Account',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = Schema.Struct({
                    license_allocations: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          user: UserReferenceSchema,
                          license: Schema.Unknown,
                          allocated_at: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'Indicates the date and time the License was allocated to the User',
                          }),
                        }),
                      ),
                    ),
                  })
                  const M1 = PaginationSchema
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            ),
            examples: {
              response: {
                summary: 'Response Example',
                value: {
                  license_allocations: [
                    {
                      license: {
                        id: 'PIP248G',
                        name: 'Business (Full User)',
                        description: 'Event Intelligence',
                        valid_roles: [
                          'owner',
                          'admin',
                          'user',
                          'limited_user',
                          'observer',
                          'restricted_access',
                        ],
                        role_group: 'FullUser',
                        summary: 'Business (Full User)',
                        type: 'license',
                        self: null,
                        html_url: null,
                      },
                      user: { id: 'PIP248H', type: 'user_reference' },
                      allocated_at: '2021-06-01T00:00:00-05:00',
                    },
                  ],
                  offset: 0,
                  limit: 1,
                  more: false,
                  total: 2,
                },
              },
            },
          },
        },
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        offset: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('application/vnd.pagerduty+json;version=2'),
          ),
        ),
        'content-type': Schema.Literal('application/json').pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
