import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(DisassociateMacSecKeyResponseSchema) } },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: { 'application/json': { schema: resolver(DirectConnectClientExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'OvertureService.DisassociateMacSecKey'",
    }),
  ),
  validator('json', DisassociateMacSecKeyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
