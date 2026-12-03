import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const administeredHandler = new Hono()
  .get('/administered/identities/me', (c) => { throw new Error('Not implemented') })
  .get('/administered/identities/me/api/keys', (c) => { throw new Error('Not implemented') })
  .post('/administered/identities/me/api/keys/generate', (c) => { throw new Error('Not implemented') })
  .post(
    '/administered/identities/me/api/keys/:suffix/revoke',
    tbValidator('param', Type.Object({ suffix: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/entitlements',
    tbValidator(
      'query',
      Type.Object({
        skus: Type.Optional(Type.Array(Type.String())),
        subscriptionType: Type.Optional(
          Type.Union([Type.Literal('termed'), Type.Literal('unified')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        subscriptionIds: Type.Optional(Type.Array(Type.String())),
        organizationIds: Type.Array(Type.String()),
        statuses: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active'),
              Type.Literal('canceled'),
              Type.Literal('expired'),
              Type.Literal('inactive'),
              Type.Literal('out_of_compliance'),
            ]),
          ),
        ),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
        skus: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        startDate: Type.Optional(
          Type.Union([
            Type.Object({
              lt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values less than the given value',
                }),
              ),
              gt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                }),
              ),
              lte: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                }),
              ),
              gte: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                }),
              ),
              neq: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                }),
              ),
            }),
            Type.String({ format: 'date-time' }),
          ]),
        ),
        endDate: Type.Optional(
          Type.Union([
            Type.Object({
              lt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values less than the given value',
                }),
              ),
              gt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values greater than the given value',
                }),
              ),
              lte: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values less than or equal to the given value',
                }),
              ),
              gte: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values greater than or equal to the given value',
                }),
              ),
              neq: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'comparative operator used to filter for all values not equal to the given value',
                }),
              ),
            }),
            Type.String({ format: 'date-time' }),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claim',
    tbValidator(
      'query',
      Type.Object({
        validate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          claimKey: Type.String({ description: "The subscription's claim key" }),
          organizationId: Type.String({
            description: 'The id of the organization claiming the subscription',
          }),
          name: Type.Optional(
            Type.String({ description: 'Friendly name to identify the subscription' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'Extra details or notes about the subscription' }),
          ),
        },
        {
          examples: [
            {
              validate: true,
              claimKey: 'S2345-6789A-BCDEF-GHJKM',
              organizationId: '12345678910',
              name: 'Corporate subscription',
              description: 'Subscription for all main offices',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claimKey/validate',
    tbValidator(
      'json',
      Type.Object(
        { claimKey: Type.String({ description: "The subscription's claim key" }) },
        { examples: [{ claimKey: 'S2345-6789A-BCDEF-GHJKM' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/administered/licensing/subscription/subscriptions/compliance/statuses',
    tbValidator(
      'query',
      Type.Object({
        organizationIds: Type.Array(Type.String()),
        subscriptionIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/:subscriptionId/bind',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        validate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          networkIds: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of network ids to bind to the subscription',
            }),
          ),
        },
        { examples: [{ networkIds: ['L_1234', 'N_5678'], validate: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
