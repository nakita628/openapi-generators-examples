import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CoreReadyToPaySchema,
  ReadyToPayMethodsSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const readyToPayHandler = new Hono().post(
  '/ready-to-pay',
  describeRoute({
    description:
      'Get available payment methods for a specific transaction or a purchase.\n\nThe payment methods order shown to a customer **SHOULD** be the same as the order in the response.\n\nThe list of available methods is generated from available [Gateway Accounts](https://user-api-docs.rebilly.com/tag/Gateway-Accounts)\nintersected with the last matched [Rules Engine](https://user-api-docs.rebilly.com/tag/Rules#operation/PutEventRule)\n`adjust-ready-to-pay` action on `ready-to-pay-requested` event.\n\nIf there were no actions matched for the specific request – all methods supported by the Gateway Accounts are sent.\n\nTo invert this behavior – place an all-matching rule at the very end of the `ready-to-pay-requested` event in\nRules Engine with an empty `paymentMethods` property of the `adjust-ready-to-pay` action.\n',
    operationId: 'PostReadyToPay',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReadyToPayMethodsSchema)),
          },
        },
        description: 'Payment methods retrieved.',
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '422': ValidationErrorResponse,
    },
    summary: 'Ready to Pay',
    tags: ['Transactions'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'organization-id': Schema.optionalKey(ResourceIdSchema) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CoreReadyToPaySchema)),
  (c) => { throw new Error('Not implemented') },
)
