import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ClientErrorSchema, InviteSchema } from '../components'

export const invitesHandler = new Hono()
  .post(
    '/invites',
    describeRoute({
      description:
        'Invites an existing external user to join an enterprise.\n\nThe existing user can not be part of another enterprise and\nmust already have a Box account. Once invited, the user will receive an\nemail and are prompted to accept the invitation within the\nBox web application.\n\nThis method requires the "Manage An Enterprise" scope enabled for\nthe application, which can be enabled within the developer console.',
      operationId: 'post_invites',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InviteSchema)) },
          },
          description: 'Returns a new invite object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Create user invite',
      tags: ['Invites'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actionable_by: Schema.StructWithRest(
            Schema.Struct({
              login: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The login of the invited user',
                  jsonSchemaExamples: ['john@example.com'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => ['id'].every((key) => key in input)))
            .annotate({ description: 'The user to invite' }),
          enterprise: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the enterprise',
              jsonSchemaExamples: ['1232234'],
            }),
          }).annotate({ description: 'The enterprise to invite the user to' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/invites/:invite_id',
    describeRoute({
      description: 'Returns the status of a user invite.',
      operationId: 'get_invites_id',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InviteSchema)) },
          },
          description: 'Returns an invite object',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get user invite status',
      tags: ['Invites'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invite_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
