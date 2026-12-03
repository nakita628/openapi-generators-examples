import { t, type UnwrapSchema } from 'elysia'

export const V4Model = {
  getDomainsQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getDomainsResponse200: t.Object(
    {
      domains: t.Array(
        t.Object({
          boughtAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
            }),
            t.Null(),
          ]),
          cdnEnabled: t.Boolean({
            description: 'Wether the Cloudfare CDN is enabled for the domain or not',
          }),
          createdAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'A timestamp that shows when the domain was created',
            }),
            t.Null(),
          ]),
          expiresAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: "The expiration date for the domain in case it's in ZEIT",
            }),
            t.Null(),
          ]),
          id: t.String({ description: 'The unique identifier of the domain.' }),
          intendedNameservers: t.Array(
            t.String({ description: 'An intended nameserver for the domain' }),
            {
              description:
                'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
            },
          ),
          name: t.String({ description: 'The domain name including the TLD' }),
          nameservers: t.Array(t.String({ description: 'A nameserver the domain has set' }), {
            description: 'The current nameservers we have detected for the domain',
          }),
          nsVerifiedAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The timestamp of the last time the domain was verified using Nameservers',
            }),
            t.Null(),
          ]),
          orderedAt: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
              }),
              t.Null(),
            ]),
          ),
          serviceType: t.UnionEnum(['zeit.world', 'external', 'na'], {
            description: 'Indicates the current DNS service the domain is using',
            default: undefined,
          }),
          transferredAt: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
              }),
              t.Null(),
            ]),
          ),
          txtVerifiedAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The timestamp of the last time the domain was verified using a TXT record',
            }),
            t.Null(),
          ]),
          verificationRecord: t.String({
            description:
              'Indicates the verification record that should be used to verify the domain using a TXT record',
          }),
          verified: t.Boolean({
            description: 'Indicates if the domain ownership was already verified',
          }),
        }),
        { description: 'An Array of domains for the given account' },
      ),
    },
    {
      example: {
        domains: [
          {
            boughtAt: 1549492066000,
            cdnEnabled: false,
            createdAt: 1549492062697,
            expiresAt: 1581033599000,
            id: 'Qmf2RSrNz5sqt6nznp4JpAyXgT6pY65qwJJn8gESt2iKoi',
            intendedNameservers: [
              'b.zeit-world.co.uk',
              'c.zeit-world.org',
              'e.zeit-world.com',
              'f.zeit-world.net',
            ],
            name: 'zeit.rocks',
            nameservers: [
              'f.zeit-world.net',
              'e.zeit-world.com',
              'b.zeit-world.co.uk',
              'c.zeit-world.org',
            ],
            nsVerifiedAt: 1549492417256,
            orderedAt: 1549492057859,
            serviceType: 'zeit.world',
            txtVerifiedAt: null,
            verificationRecord: 'QmReErtvkKUkogSYEAFJCQVPboxRcrCygaFG8xUKinurD4',
            verified: true,
          },
        ],
      },
    },
  ),
  getDomainParams: t.Object({ name: t.String() }),
  getDomainQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getDomainResponse200: t.Object(
    {
      domain: t.Object(
        {
          aliases: t.Array(
            t.Object({
              alias: t.String(),
              created: t.Integer({ maximum: 9007199254740991 }),
              id: t.String(),
            }),
            { description: 'Collection of aliases where the domain is used.' },
          ),
          boughtAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'A timestamp to tell when the domain was purchase if it was purchased with ZEIT',
            }),
            t.Null(),
          ]),
          cdnEnabled: t.Boolean({
            description: 'Wether the Cloudfare CDN is enabled for the domain or not',
          }),
          certs: t.Array(
            t.Object({
              cns: t.Array(t.String()),
              created: t.Integer({ maximum: 9007199254740991 }),
              id: t.String(),
            }),
            { description: 'Collection of certs for the domain' },
          ),
          createdAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: 'A timestamp that shows when the domain was created',
            }),
            t.Null(),
          ]),
          creator: t.Object(
            {
              customerId: t.Optional(t.String()),
              email: t.String(),
              id: t.String(),
              isDomainReseller: t.Optional(t.Boolean()),
              username: t.String(),
            },
            { description: 'Information about who added the domain' },
          ),
          expiresAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description: "The expiration date for the domain in case it's in ZEIT",
            }),
            t.Null(),
          ]),
          id: t.String({ description: 'The unique identifier of the domain.' }),
          intendedNameservers: t.Array(
            t.String({ description: 'An intended nameserver for the domain' }),
            {
              description:
                'The set of nameservers ZEIT requires the user to set to verify the domain with Nameservers',
            },
          ),
          name: t.String({ description: 'The domain name including the TLD' }),
          nameservers: t.Array(t.String({ description: 'A nameserver the domain has set' }), {
            description: 'The current nameservers we have detected for the domain',
          }),
          nsVerifiedAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The timestamp of the last time the domain was verified using Nameservers',
            }),
            t.Null(),
          ]),
          orderedAt: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'A timestamp indicating when the domain was ordered if it was purchased with ZEIT',
              }),
              t.Null(),
            ]),
          ),
          serviceType: t.UnionEnum(['zeit.world', 'external', 'na'], {
            description: 'Indicates the current DNS service the domain is using',
            default: undefined,
          }),
          suffix: t.Boolean({
            description:
              'Tells if the domain is being used as a custom suffix for the user or team',
          }),
          transferredAt: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'If the domain was transferred to ZEIT, it indicates the timestamp for when the transfer was started',
              }),
              t.Null(),
            ]),
          ),
          txtVerifiedAt: t.Union([
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The timestamp of the last time the domain was verified using a TXT record',
            }),
            t.Null(),
          ]),
          verificationRecord: t.String({
            description:
              'Indicates the verification record that should be used to verify the domain using a TXT record',
          }),
          verified: t.Boolean({
            description: 'Indicates if the domain ownership was already verified',
          }),
        },
        { description: 'The domain information' },
      ),
    },
    {
      example: {
        domain: {
          aliases: [],
          boughtAt: null,
          cdnEnabled: false,
          certs: [],
          createdAt: 1544658552174,
          creator: {
            customerId: 'cus_COxSxT1ysva5Xa',
            email: 'demo@zeit.co',
            id: 'ZspSRT4ljIEEmMHgoDwKWDei',
            username: 'zeit_user',
          },
          expiresAt: null,
          id: 'EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1',
          intendedNameservers: [
            'a.zeit-world.co.uk',
            'c.zeit-world.org',
            'd.zeit-world.com',
            'f.zeit-world.net',
          ],
          name: 'my-zeit-domain.website',
          nameservers: ['ns1.nameserver.net', 'ns2.nameserver.net'],
          nsVerifiedAt: null,
          serviceType: 'external',
          suffix: false,
          txtVerifiedAt: null,
          verificationRecord: 'YMc9dEJKbAncYtTqSH8dp1j5NXycfEzyjkzBJ3m3UGwR43',
          verified: false,
        },
      },
    },
  ),
  getDomainResponse404: t.Object(
    { error: t.Object({ code: t.Literal('not_found'), message: t.String(), name: t.String() }) },
    {
      example: {
        error: {
          code: 'not_found',
          message: 'The domain with name zeit.rocks could not be found',
          name: 'zeit.rocks',
        },
      },
    },
  ),
} as const

export type V4Model = { [k in keyof typeof V4Model]: UnwrapSchema<(typeof V4Model)[k]> }
