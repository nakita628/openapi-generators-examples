import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TagSchema,
  DedicatedHostIdSchema,
  PurchaseHostReservationResultSchema,
  ResourceTypeSchema,
} from '../components'

export const actionPurchaseHostReservationHandler = new Hono()
  .get(
    '/#Action=PurchaseHostReservation',
    describeRoute({
      operationId: 'GET_PurchaseHostReservation',
      description:
        'Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PurchaseHostReservationResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClientToken: v.optional(v.string()),
        CurrencyCode: v.optional(v.literal('USD')),
        HostIdSet: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([DedicatedHostIdSchema, v.any()])),
        ),
        LimitPrice: v.optional(v.string()),
        OfferingId: v.string(),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Action: v.literal('PurchaseHostReservation'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=PurchaseHostReservation',
    describeRoute({
      operationId: 'POST_PurchaseHostReservation',
      description:
        'Purchase a reservation with configurations that match those of your Dedicated Host. You must have active Dedicated Hosts in your account before you purchase a reservation. This action results in the specified reservation being purchased and charged to your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PurchaseHostReservationResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('PurchaseHostReservation'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
