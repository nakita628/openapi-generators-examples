import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  AuthorizationInvalidResponse,
  OrganizationDomainsResponse,
} from '../components'

export const organizationDomainsHandler = new Hono().get(
  '/organization_domains',
  describeRoute({
    operationId: 'ListAllOrganizationDomains',
    summary: 'List all organization domains',
    description:
      'Retrieves a list of all organization domains within the current instance.\nThis endpoint can be used to list all domains across all organizations\nor filter domains by organization, verification status, enrollment mode, or search query.\n\nThe response includes pagination information and details about each domain\nincluding its verification status, enrollment mode, and associated counts.\n',
    tags: ['Organization Domains'],
    responses: {
      '200': OrganizationDomainsResponse,
      '401': AuthenticationInvalidResponse,
      '403': AuthorizationInvalidResponse,
      '422': UnprocessableEntityResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        organization_id: Schema.optionalKey(Schema.String),
        verified: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        enrollment_mode: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'manual_invitation',
                  'automatic_invitation',
                  'automatic_suggestion',
                  'enterprise_sso',
                  '-manual_invitation',
                  '-automatic_invitation',
                  '-automatic_suggestion',
                  '-enterprise_sso',
                ]),
              ),
            ),
          ),
        ),
        query: Schema.optionalKey(Schema.String),
        domains: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-created_at'))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
