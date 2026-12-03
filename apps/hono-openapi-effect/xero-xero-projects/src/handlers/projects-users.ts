import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ProjectUsersSchema, _400ErrorResponse } from '../components'

export const projectsUsersHandler = new Hono().get(
  '/ProjectsUsers',
  describeRoute({
    security: [{ OAuth2: ['projects', 'projects.read'] }],
    tags: ['Project'],
    summary: 'Retrieves a list of all project users',
    operationId: 'getProjectUsers',
    description: 'Allows you to retrieve the users on a projects.',
    responses: {
      '200': {
        description: 'OK/success, returns a list of project users',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProjectUsersSchema)),
            example: {
              pagination: { page: 1, pageSize: 50, pageCount: 1, itemCount: 2 },
              items: [
                {
                  userId: '740add2a-a703-4b8a-a670-1093919c2040',
                  name: 'Test User',
                  email: 'test@xero.com',
                },
                {
                  userId: '00000000-0000-0000-0000-000000000000',
                  name: 'API Team',
                  email: 'api@xero.com',
                },
              ],
            },
          },
        },
      },
      '400': _400ErrorResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
          .annotate({ jsonSchemaExamples: [1] }),
        pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
          .annotate({ jsonSchemaExamples: [100] }),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
