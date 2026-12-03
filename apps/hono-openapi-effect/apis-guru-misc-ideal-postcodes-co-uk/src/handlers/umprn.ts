import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ApiKeyParamSchema,
  ErrorResponseSchema,
  FilterParamSchema,
  UMPRNResponseSchema,
} from '../components'

export const umprnHandler = new Hono().get(
  '/umprn/:umprn',
  describeRoute({
    description:
      'Returns a multiple occupancy address identifited via its UMPRN (Multiple Residence Unique ID).\n\nUMPRNs are a unique numeric code for any Multiple Residence household on the optional Multiple Residence dataset.\n\n## Testing\n\nTo test your implementation of our API we have a range of test UMPRNs that yield both successful and unsuccessful responses to your request. They are the following\n\n- `0` Returns a successful UMPRN lookup response `2000`\n- `-1` Returns "UMPRN not found", error `4044`\n- `-2` Returns "no lookups remaining", error `4020`\n- `-3` Returns "daily (or individual) lookup limit breached", error `4021`\n\nTest request undergo the usual authentication and restriction rules. This is to help surface any issues that occur during implementation and does not cost you a lookup.\n\n### Pricing\n\nPer lookup charges apply. Empty responses are not charged.\n',
    operationId: 'UMPRN',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UMPRNResponseSchema)) },
        },
        description: 'Success',
        headers: {},
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Resource not found',
      },
    },
    summary: 'Retrieve by UMPRN',
    tags: ['UK'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ umprn: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(ApiKeyParamSchema),
        filter: Schema.optionalKey(FilterParamSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
