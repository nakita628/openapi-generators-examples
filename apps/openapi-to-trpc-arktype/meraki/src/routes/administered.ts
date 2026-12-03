import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const administeredRouter = t.router({
  getAdministeredIdentitiesMe: t.procedure
    .output(
      type({
        'name?': type('string').describe('Username'),
        'email?': type('string').describe('User email'),
        'lastUsedDashboardAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Last seen active on Dashboard UI'),
        'authentication?': type({
          'mode?': type('string').describe('Authentication mode'),
          'api?': type({
            'key?': type({
              'created?': type('boolean').describe('If API key is created for this user'),
            }).describe('API key'),
          }).describe('API authentication'),
          'twoFactor?': type({
            'enabled?': type('boolean').describe(
              'If twoFactor authentication is enabled for this user',
            ),
          }).describe('TwoFactor authentication'),
          'saml?': type({
            'enabled?': type('boolean').describe('If SAML authentication is enabled for this user'),
          }).describe('SAML authentication'),
        }).describe('Authentication info'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredIdentitiesMeApiKeys: t.procedure
    .output(
      type(
        type({
          'suffix?': type('string').describe('Last 4 characters of the API key'),
          'createdAt?': type('string').describe('Date that the API key was created'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysGenerate: t.procedure
    .output(
      type({
        'key?': type('string').describe(
          'API key in plaintext. This value will not be accessible outside of key generation',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredIdentitiesMeApiKeysSuffixRevoke: t.procedure
    .input(type({ suffix: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionEntitlements: t.procedure
    .input(type({ 'skus?': 'string[]', 'subscriptionType?': "'termed' | 'unified'" }))
    .output(
      type({
        'sku?': type('string').describe('The SKU identifier of the entitlement'),
        'name?': type('string').describe('The user-facing name of the entitlement'),
        'productType?': type('string').describe('The product type of the entitlement'),
        'productClass?': type('string').describe(
          'The product class associated with the entitlement',
        ),
        'featureTier?': type('string').describe(
          'The feature tier associated with the entitlement (null for add-ons)',
        ),
        'isAddOn?': type('boolean').describe('Whether or not the entitlement is an add-on'),
        'isFree?': type('boolean').describe('Whether or not the entitlement is granted for free'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptions: t.procedure
    .input(
      type({
        'perPage?': 'number.integer',
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'subscriptionIds?': 'string[]',
        organizationIds: 'string[]',
        'statuses?': type(
          "'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'",
        ).array(),
        'productTypes?': type(
          "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
        ).array(),
        'skus?': 'string[]',
        'name?': 'string',
        'startDate?': type(
          type({
            'lt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than the given value',
            ),
            'gt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than the given value',
            ),
            'lte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than or equal to the given value',
            ),
            'gte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than or equal to the given value',
            ),
            'neq?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values not equal to the given value',
            ),
          }),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'endDate?': type(
          type({
            'lt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than the given value',
            ),
            'gt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than the given value',
            ),
            'lte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values less than or equal to the given value',
            ),
            'gte?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values greater than or equal to the given value',
            ),
            'neq?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'comparative operator used to filter for all values not equal to the given value',
            ),
          }),
        ).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(
      type(
        type({
          'subscriptionId?': type('string').describe("Subscription's ID"),
          'name?': type('string').describe('Subscription name'),
          'description?': type('string').describe('Subscription description'),
          'status?': type(
            "'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'",
          ).describe('Subscription status'),
          'startDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Subscription start date'),
          'endDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Subscription expiration date'),
          'lastUpdatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the subscription was last changed'),
          'webOrderId?': type('string').describe('Web order id'),
          'type?': type("'enterpriseAgreement' | 'termed'").describe('Subscription type'),
          'smartAccount?': type({
            'status?': type('string').describe('Subscription Smart Account status'),
            'account?': type({
              'id?': type('string').describe('Smart Account ID'),
              'name?': type('string').describe('The name of the smart account'),
              'domain?': type('string').describe('The domain of the Smart Account'),
            }).describe('Smart Account data'),
          }).describe('Smart Account linkage information'),
          'renewalRequested?': type('boolean').describe(
            'Whether a renewal has been requested for the subscription',
          ),
          'productTypes?': type(
            "'accessManager' | 'appliance' | 'camera' | 'cellularGateway' | 'sensor' | 'switch' | 'systemsManager' | 'wireless'",
          )
            .array()
            .describe('Products the subscription has entitlements for'),
          'entitlements?': type(
            type({
              'sku?': type('string').describe('SKU of the required product'),
              'seats?': type({
                'assigned?': type('number.integer').describe('Number of seats in use'),
                'available?': type('number.integer').describe('Number of seats available for use'),
                'limit?': type('number.integer').describe(
                  'Total number of seats provided by this subscription for this sku',
                ),
              }).describe('Seat distribution'),
            }),
          )
            .array()
            .describe('Entitlement info'),
          'counts?': type({
            'seats?': type({
              'assigned?': type('number.integer').describe('Number of seats in use'),
              'available?': type('number.integer').describe('Number of seats available for use'),
              'limit?': type('number.integer').describe(
                'Total number of seats provided by this subscription',
              ),
            }).describe('Seat distribution'),
            'networks?': type('number.integer').describe(
              'Number of networks bound to this subscription',
            ),
            'organizations?': type('number.integer').describe(
              'Number of organizations bound to this subscription',
            ),
          }).describe('Numeric breakdown of network, organizations, entitlement counts'),
          'enterpriseAgreement?': type({
            'suites?': type('string[]').describe(
              'List of suites included. Empty for non-EA subscriptions.',
            ),
          }).describe('enterprise agreement details'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsClaim: t.procedure
    .input(
      type({
        'validate?': 'boolean',
        claimKey: type('string').describe("The subscription's claim key"),
        organizationId: type('string').describe(
          'The id of the organization claiming the subscription',
        ),
        'name?': type('string').describe('Friendly name to identify the subscription'),
        'description?': type('string').describe('Extra details or notes about the subscription'),
      }),
    )
    .output(
      type({
        'subscriptionId?': type('string').describe("Subscription's ID"),
        'name?': type('string').describe('Subscription name'),
        'description?': type('string').describe('Subscription description'),
        'status?': type(
          "'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'",
        ).describe('Subscription status'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Subscription start date'),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Subscription expiration date'),
        'lastUpdatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the subscription was last changed'),
        'webOrderId?': type('string').describe('Web order id'),
        'type?': type("'enterpriseAgreement' | 'termed'").describe('Subscription type'),
        'smartAccount?': type({
          'status?': type('string').describe('Subscription Smart Account status'),
          'account?': type({
            'id?': type('string').describe('Smart Account ID'),
            'name?': type('string').describe('The name of the smart account'),
            'domain?': type('string').describe('The domain of the Smart Account'),
          }).describe('Smart Account data'),
        }).describe('Smart Account linkage information'),
        'renewalRequested?': type('boolean').describe(
          'Whether a renewal has been requested for the subscription',
        ),
        'productTypes?': type(
          "'accessManager' | 'appliance' | 'camera' | 'cellularGateway' | 'sensor' | 'switch' | 'systemsManager' | 'wireless'",
        )
          .array()
          .describe('Products the subscription has entitlements for'),
        'entitlements?': type(
          type({
            'sku?': type('string').describe('SKU of the required product'),
            'seats?': type({
              'assigned?': type('number.integer').describe('Number of seats in use'),
              'available?': type('number.integer').describe('Number of seats available for use'),
              'limit?': type('number.integer').describe(
                'Total number of seats provided by this subscription for this sku',
              ),
            }).describe('Seat distribution'),
          }),
        )
          .array()
          .describe('Entitlement info'),
        'counts?': type({
          'seats?': type({
            'assigned?': type('number.integer').describe('Number of seats in use'),
            'available?': type('number.integer').describe('Number of seats available for use'),
            'limit?': type('number.integer').describe(
              'Total number of seats provided by this subscription',
            ),
          }).describe('Seat distribution'),
          'networks?': type('number.integer').describe(
            'Number of networks bound to this subscription',
          ),
          'organizations?': type('number.integer').describe(
            'Number of organizations bound to this subscription',
          ),
        }).describe('Numeric breakdown of network, organizations, entitlement counts'),
        'enterpriseAgreement?': type({
          'suites?': type('string[]').describe(
            'List of suites included. Empty for non-EA subscriptions.',
          ),
        }).describe('enterprise agreement details'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidate: t.procedure
    .input(type({ claimKey: type('string').describe("The subscription's claim key") }))
    .output(
      type({
        'subscriptionId?': type('string').describe("Subscription's ID"),
        'name?': type('string').describe('Subscription name'),
        'description?': type('string').describe('Subscription description'),
        'status?': type(
          "'active' | 'canceled' | 'expired' | 'inactive' | 'out_of_compliance'",
        ).describe('Subscription status'),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Subscription start date'),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Subscription expiration date'),
        'lastUpdatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the subscription was last changed'),
        'webOrderId?': type('string').describe('Web order id'),
        'type?': type("'enterpriseAgreement' | 'termed'").describe('Subscription type'),
        'smartAccount?': type({
          'status?': type('string').describe('Subscription Smart Account status'),
          'account?': type({
            'id?': type('string').describe('Smart Account ID'),
            'name?': type('string').describe('The name of the smart account'),
            'domain?': type('string').describe('The domain of the Smart Account'),
          }).describe('Smart Account data'),
        }).describe('Smart Account linkage information'),
        'renewalRequested?': type('boolean').describe(
          'Whether a renewal has been requested for the subscription',
        ),
        'productTypes?': type(
          "'accessManager' | 'appliance' | 'camera' | 'cellularGateway' | 'sensor' | 'switch' | 'systemsManager' | 'wireless'",
        )
          .array()
          .describe('Products the subscription has entitlements for'),
        'entitlements?': type(
          type({
            'sku?': type('string').describe('SKU of the required product'),
            'seats?': type({
              'assigned?': type('number.integer').describe('Number of seats in use'),
              'available?': type('number.integer').describe('Number of seats available for use'),
              'limit?': type('number.integer').describe(
                'Total number of seats provided by this subscription for this sku',
              ),
            }).describe('Seat distribution'),
          }),
        )
          .array()
          .describe('Entitlement info'),
        'counts?': type({
          'seats?': type({
            'assigned?': type('number.integer').describe('Number of seats in use'),
            'available?': type('number.integer').describe('Number of seats available for use'),
            'limit?': type('number.integer').describe(
              'Total number of seats provided by this subscription',
            ),
          }).describe('Seat distribution'),
          'networks?': type('number.integer').describe(
            'Number of networks bound to this subscription',
          ),
          'organizations?': type('number.integer').describe(
            'Number of organizations bound to this subscription',
          ),
        }).describe('Numeric breakdown of network, organizations, entitlement counts'),
        'enterpriseAgreement?': type({
          'suites?': type('string[]').describe(
            'List of suites included. Empty for non-EA subscriptions.',
          ),
        }).describe('enterprise agreement details'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses: t.procedure
    .input(type({ organizationIds: 'string[]', 'subscriptionIds?': 'string[]' }))
    .output(
      type(
        type({
          'subscription?': type({
            'id?': type('string').describe("Subscription's ID"),
            'name?': type('string').describe('Friendly name to identify the subscription'),
            'status?': type('string').describe(
              'One of the following: "inactive" | "active" | "out_of_compliance" | "expired" | "canceled"',
            ),
          }).describe('Subscription details'),
          'violations?': type({
            'byProductClass?': type(
              type({
                'productClass?': type('string').describe('Name of the product class'),
                'gracePeriodEndsAt?': type('string').describe(
                  'End date of the grace period in ISO 8601 format',
                ),
                'missing?': type({
                  'entitlements?': type(
                    type({
                      'sku?': type('string').describe('SKU of the required product'),
                      'quantity?': type('number.integer').describe('Number required'),
                    }),
                  )
                    .array()
                    .describe('List of missing entitlements'),
                }).describe('Missing entitlements details'),
              }),
            )
              .array()
              .describe('List of violations by product class that are not compliance'),
          }).describe('Violations'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdministeredLicensingSubscriptionSubscriptionsSubscriptionIdBind: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        'validate?': 'boolean',
        'networkIds?': type('string[]').describe('List of network ids to bind to the subscription'),
      }),
    )
    .output(
      type({
        'subscriptionId?': type('string').describe('Subscription ID'),
        'networks?': type(
          type({
            'id?': type('string').describe('Network ID'),
            'name?': type('string').describe('Network name'),
          }),
        )
          .array()
          .describe('Unbound networks'),
        'errors?': type('string[]').describe('Array of errors if failed'),
        'insufficientEntitlements?': type(
          type({
            'sku?': type('string').describe('SKU of the required product'),
            'quantity?': type('number.integer').describe('Number required'),
          }),
        )
          .array()
          .describe(
            'A list of entitlements required to successfully bind the networks to the subscription',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
