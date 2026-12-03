import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BalanceInquiryRequestSchema, BalanceInquiryResponseSchema } from '../components'

export const balanceinquiryHandler = new Hono().post(
  '/balanceinquiry',
  describeRoute({
    description:
      'It conveys Information related to the account for which a Balance Inquiry is requested.\nContent of the Balance Inquiry Request message.',
    summary: 'BalanceInquiry Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(BalanceInquiryResponseSchema)),
          },
        },
        description:
          'Content of the Balance Inquiry Response message.\nIt conveys the balance and the identification of the associated payment, loyalty or stored value account.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(BalanceInquiryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
