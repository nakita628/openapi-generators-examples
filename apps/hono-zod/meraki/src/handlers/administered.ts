import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const administeredHandler = new Hono()
  .get('/administered/identities/me', (c) => { throw new Error('Not implemented') })
  .get('/administered/identities/me/api/keys', (c) => { throw new Error('Not implemented') })
  .post('/administered/identities/me/api/keys/generate', (c) => { throw new Error('Not implemented') })
  .post(
    '/administered/identities/me/api/keys/:suffix/revoke',
    sValidator('param', z.object({ suffix: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/entitlements',
    sValidator(
      'query',
      z.object({
        skus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        subscriptionType: z.enum(['termed', 'unified']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/subscriptions',
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        subscriptionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        organizationIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['active', 'canceled', 'expired', 'inactive', 'out_of_compliance'])),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
        skus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        startDate: z
          .union([
            z.object({
              lt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than the given value',
                })
                .exactOptional(),
              gt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                })
                .exactOptional(),
              lte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                })
                .exactOptional(),
              gte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                })
                .exactOptional(),
              neq: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                })
                .exactOptional(),
            }),
            z.iso.datetime({ offset: true }),
          ])
          .exactOptional(),
        endDate: z
          .union([
            z.object({
              lt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than the given value',
                })
                .exactOptional(),
              gt: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                })
                .exactOptional(),
              lte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                })
                .exactOptional(),
              gte: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                })
                .exactOptional(),
              neq: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                })
                .exactOptional(),
            }),
            z.iso.datetime({ offset: true }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claim',
    sValidator('query', z.object({ validate: z.stringbool().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          claimKey: z.string().meta({ description: "The subscription's claim key" }),
          organizationId: z
            .string()
            .meta({ description: 'The id of the organization claiming the subscription' }),
          name: z
            .string()
            .meta({ description: 'Friendly name to identify the subscription' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Extra details or notes about the subscription' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              validate: true,
              claimKey: 'S2345-6789A-BCDEF-GHJKM',
              organizationId: '12345678910',
              name: 'Corporate subscription',
              description: 'Subscription for all main offices',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claimKey/validate',
    sValidator(
      'json',
      z
        .object({ claimKey: z.string().meta({ description: "The subscription's claim key" }) })
        .meta({ examples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/subscriptions/compliance/statuses',
    sValidator(
      'query',
      z.object({
        organizationIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        subscriptionIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/:subscriptionId/bind',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    sValidator('query', z.object({ validate: z.stringbool().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          networkIds: z
            .array(z.string())
            .meta({ description: 'List of network ids to bind to the subscription' })
            .exactOptional(),
        })
        .meta({ examples: [{ networkIds: ['L_1234', 'N_5678'], validate: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
