import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  ConnectionSchema,
  AllocateHostedConnectionRequestSchema,
  DuplicateTagKeysExceptionSchema,
  TooManyTagsExceptionSchema,
} from '../components'

export const xAmzTargetOvertureServiceAllocateHostedConnectionHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateHostedConnection',
  describeRoute({
    operationId: 'AllocateHostedConnection',
    description:
      '<p>Creates a hosted connection on the specified interconnect or a link aggregation group (LAG) of interconnects.</p> <p>Allocates a VLAN number and a specified amount of capacity (bandwidth) for use by a hosted connection on the specified interconnect or LAG of interconnects. Amazon Web Services polices the hosted connection for the specified capacity and the Direct Connect Partner must also police the hosted connection for the specified capacity.</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ConnectionSchema) } },
      },
      '480': {
        description: 'DuplicateTagKeysException',
        content: { 'application/json': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
      },
      '481': {
        description: 'TooManyTagsException',
        content: { 'application/json': { schema: resolver(TooManyTagsExceptionSchema) } },
      },
      '482': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': "'OvertureService.AllocateHostedConnection'",
    }),
  ),
  validator('json', AllocateHostedConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
