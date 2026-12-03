import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  DuplicateTagKeysExceptionSchema,
  TooManyTagsExceptionSchema,
  AllocateTransitVirtualInterfaceResultSchema,
  AllocateTransitVirtualInterfaceRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceAllocateTransitVirtualInterfaceHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface',
  describeRoute({
    operationId: 'AllocateTransitVirtualInterface',
    description:
      '<p>Provisions a transit virtual interface to be owned by the specified Amazon Web Services account. Use this type of interface to connect a transit gateway to your Direct Connect gateway.</p> <p>The owner of a connection provisions a transit virtual interface to be owned by the specified Amazon Web Services account.</p> <p>After you create a transit virtual interface, it must be confirmed by the owner using <a>ConfirmTransitVirtualInterface</a>. Until this step has been completed, the transit virtual interface is in the <code>requested</code> state and is not available to handle traffic.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(AllocateTransitVirtualInterfaceResultSchema),
            ),
          },
        },
      },
      '480': {
        description: 'DuplicateTagKeysException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DuplicateTagKeysExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TooManyTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DirectConnectServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DirectConnectServerExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('OvertureService.AllocateTransitVirtualInterface'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AllocateTransitVirtualInterfaceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
