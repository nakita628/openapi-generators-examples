import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DisassociateMacSecKeyResponseSchema,
  DisassociateMacSecKeyRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDisassociateMacSecKeyHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DisassociateMacSecKey',
  describeRoute({
    operationId: 'DisassociateMacSecKey',
    description:
      'Removes the association between a MAC Security (MACsec) security key and an Direct Connect dedicated connection.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DisassociateMacSecKeyResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectConnectServerExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectConnectClientExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('OvertureService.DisassociateMacSecKey'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DisassociateMacSecKeyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
