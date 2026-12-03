import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OBDomesticVRPConsentRequestSchema,
  OBVRPFundsConfirmationRequestSchema,
} from '../components'

export const domesticVrpConsentsHandler = new Hono()
  .post(
    '/domestic-vrp-consents',
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-idempotency-key': z
          .string()
          .regex(/^(?!\s)(.*)(\S)$/)
          .max(40),
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OBDomesticVRPConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrp-consents/:ConsentId',
    sValidator('param', z.object({ ConsentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domestic-vrp-consents/:ConsentId',
    sValidator('param', z.object({ ConsentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-idempotency-key': z
          .string()
          .regex(/^(?!\s)(.*)(\S)$/)
          .max(40),
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OBDomesticVRPConsentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domestic-vrp-consents/:ConsentId',
    sValidator('param', z.object({ ConsentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domestic-vrp-consents/:ConsentId',
    sValidator('param', z.object({ ConsentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-idempotency-key': z
          .string()
          .regex(/^(?!\s)(.*)(\S)$/)
          .max(40),
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.strictObject({
          op: z
            .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
            .meta({ description: 'The operation to perform' }),
          path: z
            .string()
            .meta({
              description:
                'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
            }),
          from: z
            .string()
            .meta({
              description:
                'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
            })
            .exactOptional(),
          value: z
            .any()
            .meta({
              description:
                'The value to add, replace, or test against. This may be a single string or an array of strings',
            })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domestic-vrp-consents/:ConsentId/funds-confirmation',
    sValidator('param', z.object({ ConsentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z
          .string()
          .regex(
            /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
          )
          .exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        authorization: z.string(),
        'x-jws-signature': z.string(),
        'x-customer-user-agent': z.string().exactOptional(),
        'x-client-id': z.string().exactOptional(),
      }),
    ),
    sValidator('json', OBVRPFundsConfirmationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
