import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthorizationInvalidResponse, SignUpResponse } from '../components'

export const signUpsHandler = new Hono()
  .get(
    '/sign_ups/:id',
    describeRoute({
      operationId: 'GetSignUp',
      summary: 'Retrieve a sign-up by ID',
      description: 'Retrieve the details of the sign-up with the given ID',
      tags: ['Sign Ups'],
      responses: { '200': SignUpResponse, '403': AuthorizationInvalidResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sign_ups/:id',
    describeRoute({
      operationId: 'UpdateSignUp',
      summary: 'Update a sign-up',
      description: 'Update the sign-up with the given ID',
      tags: ['Sign Ups'],
      responses: { '200': SignUpResponse, '403': AuthorizationInvalidResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
            }),
          ),
          custom_action: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, the sign-up will be marked as a custom action.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
